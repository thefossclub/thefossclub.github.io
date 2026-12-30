import { appendFile, mkdir, readFile, rm, writeFile } from "node:fs/promises"
import sharp from "sharp"

const DATA_FILE = "lib/featured-projects.json"
const LABELS = ["Project name", "Short description", "Git Repo link", "Live link", "Preview image"]
const PLACEHOLDER_IMAGE = "/projects/placeholder.svg"
const MAX_IMAGE_BYTES = 10 * 1024 * 1024

class SubmissionError extends Error {}

function parseForm(body) {
  const fields = {}
  let current = null
  for (const line of body.split(/\r?\n/)) {
    const label = LABELS.find((item) => line.trim() === `### ${item}`)
    if (label && !(label in fields)) {
      current = label
      fields[label] = ""
    } else if (current) {
      fields[current] += `${line}\n`
    }
  }
  for (const label of Object.keys(fields)) {
    const value = fields[label].trim()
    fields[label] = value === "_No response_" ? "" : value
  }
  return fields
}

function text(fields, label, max) {
  const value = (fields[label] ?? "").replace(/\s+/g, " ").trim()
  if (!value) throw new SubmissionError(`"${label}" is missing.`)
  if (value.length > max) throw new SubmissionError(`"${label}" is longer than ${max} characters.`)
  return value
}

function httpsUrl(value, label) {
  const url = URL.canParse(value) ? new URL(value) : null
  if (!url || url.protocol !== "https:" || url.username || url.password || /\s/.test(value)) {
    throw new SubmissionError(`"${label}" must be a single https:// address.`)
  }
  return url
}

function repositoryLink(fields) {
  const url = httpsUrl(text(fields, "Git Repo link", 200), "Git Repo link")
  const path = url.pathname.replace(/\/+$/, "").replace(/\.git$/, "")
  if (path.split("/").filter(Boolean).length < 2) {
    throw new SubmissionError('"Git Repo link" must point to a repository, like https://github.com/owner/project.')
  }
  return `${url.origin}${path}`
}

function liveLink(fields) {
  const value = fields["Live link"]
  return value ? httpsUrl(value, "Live link").href : undefined
}

async function previewImage(fields) {
  const value = fields["Preview image"]
  if (!value) return null
  const url = value.match(
    /https:\/\/github\.com\/user-attachments\/assets\/[0-9a-f-]{36}/,
  )?.[0]
  if (!url) throw new SubmissionError('"Preview image" must be an image uploaded to the issue.')
  const response = await fetch(url, { signal: AbortSignal.timeout(30_000) })
  if (!response.ok) throw new SubmissionError("The preview image could not be downloaded.")
  if (Number(response.headers.get("content-length")) > MAX_IMAGE_BYTES) {
    throw new SubmissionError("The preview image is larger than 10 MB.")
  }
  const input = Buffer.from(await response.arrayBuffer())
  if (input.length > MAX_IMAGE_BYTES) throw new SubmissionError("The preview image is larger than 10 MB.")
  try {
    const image = sharp(input)
    const { format } = await image.metadata()
    if (!["png", "jpeg", "webp"].includes(format)) throw new Error("format")
    return await image
      .rotate()
      .resize(1280, 720, { fit: "cover", position: "top" })
      .webp({ quality: 82 })
      .toBuffer()
  } catch {
    throw new SubmissionError("The preview image must be a valid PNG, JPEG or WebP file.")
  }
}

async function githubThumbnail(link) {
  const { origin, pathname } = new URL(link)
  if (origin !== "https://github.com") return null
  try {
    const response = await fetch(`https://opengraph.githubassets.com/1${pathname}`, {
      signal: AbortSignal.timeout(30_000),
    })
    if (!response.ok) throw new Error(`status ${response.status}`)
    const input = Buffer.from(await response.arrayBuffer())
    const [r, g, b] = await sharp(input)
      .extract({ left: 0, top: 0, width: 1, height: 1 })
      .toColourspace("srgb")
      .removeAlpha()
      .raw()
      .toBuffer()
    return await sharp(input)
      .resize(1280, 720, { fit: "contain", position: "bottom", background: { r, g, b } })
      .webp({ quality: 82 })
      .toBuffer()
  } catch (error) {
    console.warn(`GitHub thumbnail unavailable: ${error.message}`)
    return null
  }
}

async function main() {
  const { issue } = JSON.parse(await readFile(process.env.GITHUB_EVENT_PATH, "utf8"))
  const fields = parseForm(issue.body ?? "")
  const live = liveLink(fields)
  const link = repositoryLink(fields)
  const image = (await previewImage(fields)) ?? (await githubThumbnail(link))
  const imagePath = `/projects/issue-${issue.number}.webp`
  const project = {
    title: text(fields, "Project name", 60),
    description: text(fields, "Short description", 240),
    image: image ? imagePath : PLACEHOLDER_IMAGE,
    link,
    ...(live && { liveLink: live }),
    issue: issue.number,
  }

  const projects = JSON.parse(await readFile(DATA_FILE, "utf8"))
  const existing = projects.findIndex((item) => item.issue === issue.number)
  if (projects.some((item, index) => index !== existing && item.link.toLowerCase() === project.link.toLowerCase())) {
    throw new SubmissionError("This project is already featured.")
  }
  if (existing === -1) projects.push(project)
  else projects[existing] = project

  await mkdir("public/projects", { recursive: true })
  if (image) await writeFile(`public${imagePath}`, image)
  else await rm(`public${imagePath}`, { force: true })
  await writeFile(DATA_FILE, `${JSON.stringify(projects, null, 2)}\n`)
}

try {
  await main()
} catch (error) {
  if (!(error instanceof SubmissionError)) throw error
  console.error(error.message)
  if (process.env.GITHUB_OUTPUT) await appendFile(process.env.GITHUB_OUTPUT, `reason=${error.message}\n`)
  process.exitCode = 1
}

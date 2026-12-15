// Every icon on the site comes from here. Import from "@/components/icons",
// never straight from a package.
//
// UI icons (arrows, menu, calendar...) come from Tabler.
// Brand logos come from Font Awesome Free by Fonticons, Inc.
// (https://fontawesome.com), licensed CC BY 4.0. We only use its icon data,
// rendered as plain SVG below, so there's no Font Awesome runtime or CSS.
import type { SVGProps } from "react"
import {
  faArchLinux,
  faDebian,
  faDiscord,
  faDocker,
  faFirefoxBrowser,
  faGitAlt,
  faGithub,
  faGolang,
  faInstagram,
  faKubernetes,
  faLinkedin,
  faLinktree,
  faLinux,
  faMastodon,
  faMatrix,
  faPostgresql,
  faPython,
  faRaspberryPi,
  faRust,
  faTelegram,
  faWhatsapp,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons"

export {
  IconArrowDown,
  IconArrowDownRight,
  IconArrowLeft,
  IconArrowRight,
  IconArrowUp,
  IconBook,
  IconBraces,
  IconBulb,
  IconCalendar,
  IconCalendarEvent,
  IconCamera,
  IconChartBar,
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconChevronUp,
  IconDownload,
  IconExternalLink,
  IconFileCode,
  IconFileText,
  IconGitBranch,
  IconGitPullRequest,
  IconLogout,
  IconMapPin,
  IconMenu2,
  IconMicrophone,
  IconMoon,
  IconPalette,
  IconPlayerPlay,
  IconQuote,
  IconSettings,
  IconStack2,
  IconSun,
  IconTrophy,
  IconTypography,
  IconUser,
  IconUsers,
  IconVideo,
  IconWorld,
  IconX,
  IconZoomIn,
} from "@tabler/icons-react"

type FaIcon = { icon: [number, number, unknown, unknown, string | string[]] }

function fromFa({ icon: [width, height, , , path] }: FaIcon) {
  const d = Array.isArray(path) ? path.join(" ") : path
  return function BrandIcon(props: SVGProps<SVGSVGElement>) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={`0 0 ${width} ${height}`}
        width={24}
        height={24}
        fill="currentColor"
        aria-hidden="true"
        {...props}
      >
        <path d={d} />
      </svg>
    )
  }
}

export const IconBrandArchLinux = fromFa(faArchLinux)
export const IconBrandDebian = fromFa(faDebian)
export const IconBrandDiscord = fromFa(faDiscord)
export const IconBrandDocker = fromFa(faDocker)
export const IconBrandFirefox = fromFa(faFirefoxBrowser)
export const IconBrandGit = fromFa(faGitAlt)
export const IconBrandGithub = fromFa(faGithub)
export const IconBrandGolang = fromFa(faGolang)
export const IconBrandInstagram = fromFa(faInstagram)
export const IconBrandKubernetes = fromFa(faKubernetes)
export const IconBrandLinkedin = fromFa(faLinkedin)
export const IconBrandLinktree = fromFa(faLinktree)
export const IconBrandLinux = fromFa(faLinux)
export const IconBrandMastodon = fromFa(faMastodon)
export const IconBrandMatrix = fromFa(faMatrix)
export const IconBrandPostgresql = fromFa(faPostgresql)
export const IconBrandPython = fromFa(faPython)
export const IconBrandRaspberryPi = fromFa(faRaspberryPi)
export const IconBrandRust = fromFa(faRust)
export const IconBrandTelegram = fromFa(faTelegram)
export const IconBrandWhatsapp = fromFa(faWhatsapp)
export const IconBrandX = fromFa(faXTwitter)

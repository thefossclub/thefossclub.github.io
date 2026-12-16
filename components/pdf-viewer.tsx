"use client"

import { useEffect, useRef, useState } from "react"
import type { PDFDocumentProxy } from "pdfjs-dist"

type Status = "idle" | "loading" | "ready" | "error"

function PdfPage({ pdf, pageNumber, width }: { pdf: PDFDocumentProxy; pageNumber: number; width: number }) {
  const holderRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [ratio, setRatio] = useState(1.414)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let cancelled = false
    pdf.getPage(pageNumber).then((page) => {
      if (cancelled) return
      const viewport = page.getViewport({ scale: 1 })
      setRatio(viewport.height / viewport.width)
    })
    return () => {
      cancelled = true
    }
  }, [pdf, pageNumber])

  useEffect(() => {
    const holder = holderRef.current
    if (!holder) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: "800px 0px" },
    )
    observer.observe(holder)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!visible || !width) return
    const canvas = canvasRef.current
    if (!canvas) return
    let task: { cancel: () => void; promise: Promise<void> } | null = null
    let cancelled = false
    pdf.getPage(pageNumber).then((page) => {
      if (cancelled) return
      const base = page.getViewport({ scale: 1 })
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const viewport = page.getViewport({ scale: (width / base.width) * dpr })
      canvas.width = Math.floor(viewport.width)
      canvas.height = Math.floor(viewport.height)
      task = page.render({ canvas, viewport })
      task.promise.catch(() => {})
    })
    return () => {
      cancelled = true
      task?.cancel()
    }
  }, [pdf, pageNumber, visible, width])

  return (
    <div
      ref={holderRef}
      className="w-full overflow-hidden rounded-lg border border-border bg-paper"
      style={{ aspectRatio: `1 / ${ratio}` }}
    >
      <canvas ref={canvasRef} className="block h-full w-full" aria-label={`Page ${pageNumber}`} />
    </div>
  )
}

export default function PdfViewer({ url, title }: { url: string; title: string }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const [status, setStatus] = useState<Status>("idle")
  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null)
  const [width, setWidth] = useState(0)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const resize = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)))
    resize.observe(root)
    return () => resize.disconnect()
  }, [])

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    let loadingTask: { destroy: () => Promise<void> } | null = null
    let cancelled = false
    const observer = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        setStatus("loading")
        try {
          const pdfjs = await import("pdfjs-dist")
          if (!pdfjs.GlobalWorkerOptions.workerPort) {
            pdfjs.GlobalWorkerOptions.workerPort = new Worker(
              new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url),
              { type: "module" },
            )
          }
          const task = pdfjs.getDocument({ url })
          loadingTask = task
          const loaded = await task.promise
          if (cancelled) return
          setPdf(loaded)
          setStatus("ready")
        } catch {
          if (!cancelled) setStatus("error")
        }
      },
      { rootMargin: "400px 0px" },
    )
    observer.observe(root)
    return () => {
      cancelled = true
      observer.disconnect()
      loadingTask?.destroy()
    }
  }, [url])

  return (
    <div ref={rootRef} aria-label={title} className="w-full">
      {status === "ready" && pdf ? (
        <div className="flex flex-col gap-4">
          {Array.from({ length: pdf.numPages }, (_, i) => (
            <PdfPage key={i + 1} pdf={pdf} pageNumber={i + 1} width={width} />
          ))}
        </div>
      ) : status === "error" ? (
        <p className="py-16 text-center text-muted-foreground">
          The whitepaper couldn&apos;t load here.{" "}
          <a href={url} target="_blank" rel="noopener noreferrer" className="font-medium text-primary hover:text-primary-hover">
            Open the PDF
          </a>
        </p>
      ) : (
        <div className="aspect-[1/1.414] w-full rounded-lg border border-border bg-muted" />
      )}
    </div>
  )
}

"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useTheme } from "next-themes"
import { useScrolled } from "@/hooks/use-scrolled"
import { IconMenu2, IconMoon, IconSun, IconX } from "@/components/icons"
import { joinLink } from "@/lib/socials"

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about/" },
  { name: "Events", href: "/events/" },
  { name: "Projects", href: "/projects/" },
  { name: "Contact", href: "/contact/" },
]

const isFosshack = (path: string) => path.startsWith("/fosshack")

function normalize(path: string) {
  return path === "/" ? "/" : `${path.replace(/\/+$/, "")}/`
}

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/"
  if (href === "/events/" && isFosshack(pathname)) return true
  return pathname.startsWith(href)
}

// FOSS Hack pages load their own global stylesheet, and Next.js keeps a
// stylesheet around after a client-side navigation. Links that cross between
// FOSS Hack and the rest of the site do a full page load so each side starts
// with clean CSS.
function NavLink({
  href,
  pathname,
  className,
  onClick,
  children,
  ariaCurrent,
}: {
  href: string
  pathname: string
  className: string
  onClick?: () => void
  children: React.ReactNode
  ariaCurrent?: "page"
}) {
  if (isFosshack(pathname) !== isFosshack(href)) {
    return (
      <a href={href} className={className} onClick={onClick} aria-current={ariaCurrent}>
        {children}
      </a>
    )
  }
  return (
    <Link href={href} className={className} onClick={onClick} aria-current={ariaCurrent}>
      {children}
    </Link>
  )
}

export default function SiteNavbar() {
  const pathname = normalize(usePathname() || "/")
  const scrolled = useScrolled()
  const { setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => setMounted(true), [])

  const isDark = !mounted || resolvedTheme === "dark"

  // Always reads as a pill: visible border and a mostly solid background.
  // Scrolling only adds a shadow.
  const navbarBg = isDark
    ? `bg-black/80 border-white/15 ${scrolled ? "shadow-lg shadow-black/40" : ""}`
    : `bg-white/90 border-gray-200 ${scrolled ? "shadow-md" : "shadow-sm"}`

  const textColor = isDark ? "text-white" : "text-gray-900"
  const iconButton = `p-2 rounded-full transition-ui ${
    isDark ? "text-gray-300 hover:text-green-400 hover:bg-gray-800" : "text-gray-700 hover:text-green-500 hover:bg-gray-100"
  }`

  const closeMenu = () => menuRef.current?.hidePopover()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 py-3">
      <div className={`mx-auto w-full md:w-fit px-3 py-2.5 rounded-full border backdrop-blur-xl transition-ui duration-200 ${navbarBg}`}>
        <nav className="flex items-center justify-between gap-4 md:gap-12" aria-label="Main">
          <div className="flex items-center min-w-0">
            <NavLink href="/" pathname={pathname} className={`flex items-center gap-2.5 min-w-0 text-base font-bold ${textColor}`}>
              <span className="w-8 h-8 bg-white flex items-center justify-center flex-shrink-0 rounded-lg overflow-hidden">
                <img src="/LogoFOSS.webp" alt="" width={32} height={32} className="w-8 h-8 object-contain" />
              </span>
              <span className="truncate">The FOSS Club</span>
            </NavLink>
          </div>

          <ul className="hidden md:flex items-center justify-center gap-7">
            {navLinks.map((link) => {
              const active = isActive(pathname, link.href)
              return (
                <li key={link.href}>
                  <NavLink
                    href={link.href}
                    pathname={pathname}
                    ariaCurrent={active ? "page" : undefined}
                    className={`relative text-sm font-medium transition-ui hover:text-green-500 ${active ? "text-green-500" : textColor}`}
                  >
                    {link.name}
                    <span
                      aria-hidden="true"
                      className={`absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-green origin-center transition-ui duration-200 ${
                        active ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </NavLink>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              className={iconButton}
              aria-label="Toggle theme"
            >
              {mounted ? isDark ? <IconSun className="h-5 w-5" /> : <IconMoon className="h-5 w-5" /> : <span className="block h-5 w-5" />}
            </button>
            <a
              href={joinLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex rounded-full bg-gradient-green px-5 py-2 text-sm font-medium text-white transition-ui hover:opacity-90"
            >
              Join
            </a>
            <button
              type="button"
              popoverTarget="site-menu"
              className={`md:hidden ${iconButton}`}
              aria-label="Open navigation menu"
            >
              <IconMenu2 className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </div>

      <div
        id="site-menu"
        ref={menuRef}
        popover="auto"
        className={`md:hidden m-0 inset-x-4 top-20 bottom-auto h-fit w-auto rounded-3xl border p-4 shadow-xl ${
          isDark ? "bg-black border-white/15 text-white" : "bg-white border-gray-200 text-gray-900"
        }`}
      >
        <div className="flex justify-end">
          <button type="button" onClick={closeMenu} className={iconButton} aria-label="Close navigation menu">
            <IconX className="h-5 w-5" />
          </button>
        </div>
        <ul className="flex flex-col gap-1 pb-2">
          {navLinks.map((link) => {
            const active = isActive(pathname, link.href)
            return (
              <li key={link.href}>
                <NavLink
                  href={link.href}
                  pathname={pathname}
                  onClick={closeMenu}
                  ariaCurrent={active ? "page" : undefined}
                  className={`block rounded-2xl px-4 py-3 text-lg font-medium transition-ui hover:text-green-500 ${
                    active ? "text-green-500" : ""
                  }`}
                >
                  {link.name}
                </NavLink>
              </li>
            )
          })}
        </ul>
        <a
          href={joinLink}
          target="_blank"
          rel="noopener noreferrer"
          onClick={closeMenu}
          className="mt-2 flex justify-center rounded-full bg-gradient-green px-4 py-3 text-lg font-medium text-white"
        >
          Join the community
        </a>
      </div>
    </header>
  )
}

"use client"

import Link from "next/link"
import Image from "next/image"
import { Menu } from "lucide-react"
import { cn } from "@/lib/utils"
import { useScrollDirection } from "@/hooks/useScrollDirection"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"

type NavLink = {
  label: string
  href: string
  external?: boolean
}

const NAV_LINKS: NavLink[] = [
  { label: "About Me", href: "#about" },
  { label: "Professional Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact Me", href: "#contact" },
  {
    label: "Resume",
    href: "https://cooperw-downloads.s3.us-east-2.amazonaws.com/cooperw.tech/CooperWernerResume2026.pdf",
    external: true,
  },
  {
    label: "My Blog",
    href: "https://blog.cooperw.tech",
    external: true,
  },
]

export function Header() {
  const visible = useScrollDirection()

  return (
    <header
      className={cn(
        "fixed top-0 left-0 z-50 w-full border-b bg-background/95 backdrop-blur",
        "supports-backdrop-filter:bg-background/60",
        "transition-transform duration-300 ease-in-out",
        visible ? "translate-y-0" : "-translate-y-full"
      )}
    >
      <div className="flex h-16 items-center justify-between px-4">
        {/* Logo — resolves to top of page */}
        <Link
          href="#top"
          className="flex items-center lg:translate-y-1"
          aria-label="Home"
        >
          <Image
            src="/large_logo.svg"
            alt="Logo"
            width={350}
            height={80}
            priority
            className="hidden lg:block"
          />
          <Image
            src="/smaller_logo.svg"
            alt="Logo"
            width={36}
            height={36}
            priority
            className="block lg:hidden"
          />
        </Link>

        {/* Desktop nav */}
        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList className="gap-1">
            {NAV_LINKS.map((link) => (
              <NavigationMenuItem key={link.href}>
                <Link
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="text px-3 py-2 font-medium transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        {/* Mobile nav trigger */}
        <Sheet>
          <SheetTrigger className="md:hidden">
            <Menu className="h-8 w-8" />
          </SheetTrigger>
          <SheetContent side="right" className="w-72">
            <SheetTitle className="sr-only">Navigation</SheetTitle>
            <nav className="mt-12 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="rounded-md px-3 py-3 text-lg font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}

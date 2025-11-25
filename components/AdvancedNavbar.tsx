"use client"

import Link from "next/link"
import { useSession, signIn, signOut } from "next-auth/react"
import { Menu, Sparkles, ChevronDown, X, LogOut, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { ThemeToggle } from "@/components/ThemeToggle"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"
import { useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuPortal,
} from "@/components/ui/dropdown-menu"

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
]

const services = [
  { href: "/services/web-development", label: "Web Development" },
  { href: "/services/app-development", label: "App Development" },
  { href: "/services/seo", label: "SEO" },
  { href: "/services/digital-marketing", label: "Digital Marketing" },
]

export function AdvancedNavbar() {
  const { data: session } = useSession()
  const [isServicesOpen, setIsServicesOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleMobileLinkClick = () => {
    setIsMobileMenuOpen(false)
    setIsServicesOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200/40 dark:border-zinc-800/40 bg-white/70 dark:bg-zinc-900/70 backdrop-blur-xl shadow-md supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-zinc-900/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 font-bold text-lg">
          <div className="rounded-xl bg-gradient-to-r from-red-500 to-amber-600 p-2 shadow-md shadow-red-500/30">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <span className="bg-gradient-to-r from-red-500 via-orange-500 to-amber-600 bg-clip-text text-transparent font-extrabold tracking-wide">
            Punjab Tech
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {/* Home first */}
          {nav
            .filter((n) => n.href === "/")
            .map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="relative text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:text-red-600 dark:hover:text-amber-400 transition-colors group"
              >
                {n.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-red-500 to-amber-600 transition-all group-hover:w-full rounded-full"></span>
              </Link>
            ))}

          {/* Services Dropdown (shadcn) */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                className="flex items-center gap-1 text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:text-red-600 dark:hover:text-amber-400 transition-colors"
                aria-expanded={isServicesOpen}
                onClick={() => setIsServicesOpen((v) => !v)}
              >
                Services
                <ChevronDown className={cn("h-4 w-4 transition-transform", isServicesOpen && "rotate-180")} />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuPortal>
              <DropdownMenuContent align="start" className="w-56">
                {services.map((service) => (
                  <Link key={service.href} href={service.href}>
                    <DropdownMenuItem>{service.label}</DropdownMenuItem>
                  </Link>
                ))}
              </DropdownMenuContent>
            </DropdownMenuPortal>
          </DropdownMenu>

          {/* Other links (exclude Home) */}
          {nav
            .filter((n) => n.href !== "/")
            .map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="relative text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:text-red-600 dark:hover:text-amber-400 transition-colors group"
              >
                {n.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-red-500 to-amber-600 transition-all group-hover:w-full rounded-full"></span>
              </Link>
            ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />

          {/* Auth / Avatar */}
          {session ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 px-2 py-1 transition">
                  <Avatar className="w-9 h-9">
                    {session.user?.image ? (
                      <AvatarImage src={session.user.image} alt={session.user?.name || "User"} />
                    ) : (
                      <AvatarFallback>{(session.user?.name || "U").charAt(0)}</AvatarFallback>
                    )}
                  </Avatar>
                  <span className="hidden sm:inline-block text-sm font-medium text-zinc-700 dark:text-zinc-200">
                    
                  </span>
                </button>
              </DropdownMenuTrigger>

              <DropdownMenuPortal>
                <DropdownMenuContent align="end" className="w-56">
                  <Link href="/start-project">
                    <DropdownMenuItem className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      {session.user?.name}
                    </DropdownMenuItem>
                  </Link>
                  <DropdownMenuItem onSelect={() => signOut()} className="flex items-center gap-2">
                    <LogOut className="h-4 w-4" />
                    Sign out
                  </DropdownMenuItem>
                  <Separator />
                  <Link href="/privacy-policy">
                    <DropdownMenuItem>Privacy Policy</DropdownMenuItem>
                  </Link>
                  <Link href="/terms-and-conditions">
                    <DropdownMenuItem>Terms & Conditions</DropdownMenuItem>
                  </Link>
                </DropdownMenuContent>
              </DropdownMenuPortal>
            </DropdownMenu>
          ) : (
            <Button
              onClick={() => signIn("google")}
              className="font-semibold px-6 rounded-full bg-gradient-to-r from-red-500 to-amber-600 hover:from-red-600 hover:to-amber-700 text-white shadow-lg shadow-red-500/30 hover:shadow-red-500/50 transition-all"
            >
              Get Started
            </Button>
          )}
        </div>

        {/* Mobile Menu */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="rounded-lg border-zinc-300 dark:border-zinc-600 text-zinc-700 dark:text-zinc-200 hover:border-red-500 hover:text-red-600 transition-colors"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-full max-w-sm bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl border-l border-zinc-200 dark:border-zinc-700 overflow-y-auto"
            >
              <div className="flex flex-col h-full">
                {/* Mobile Header */}
                <div className="flex items-center justify-between py-6 border-b border-zinc-200 dark:border-zinc-700 px-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-gradient-to-r from-red-500 to-amber-600 p-2 shadow-md shadow-red-500/30">
                      <Sparkles className="h-4 w-4 text-white" />
                    </div>
                    <span className="font-bold text-lg bg-gradient-to-r from-red-500 to-amber-600 bg-clip-text text-transparent">Punjab Tech</span>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(false)}>
                    <X className="h-5 w-5 text-zinc-700 dark:text-zinc-200" />
                  </Button>
                </div>

                {/* Mobile Navigation */}
                <div className="flex-1 py-6 space-y-6 px-4">
                  {/* Home Link */}
                  <Link
                    href="/"
                    onClick={handleMobileLinkClick}
                    className="block text-lg font-medium text-zinc-700 dark:text-zinc-200 hover:text-red-600 dark:hover:text-amber-400 transition-colors"
                  >
                    Home
                  </Link>

                  {/* Services Section */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Services</span>
                      <button
                        onClick={() => setIsServicesOpen(!isServicesOpen)}
                        className="p-2 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                      >
                        <ChevronDown className={cn("h-5 w-5 text-zinc-600 dark:text-zinc-400 transition-transform", isServicesOpen && "rotate-180")} />
                      </button>
                    </div>

                    {isServicesOpen && (
                      <div className="ml-4 space-y-2 border-l-2 border-red-200 dark:border-red-800 pl-4">
                        {services.map((service) => (
                          <Link
                            key={service.href}
                            href={service.href}
                            onClick={handleMobileLinkClick}
                            className="block py-2 text-base text-zinc-600 dark:text-zinc-300 hover:text-red-600 dark:hover:text-amber-400 transition-colors"
                          >
                            {service.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>

                  <Separator className="bg-zinc-200 dark:bg-zinc-700" />

                  {/* Other Navigation Links */}
                  {nav
                    .filter((n) => n.href !== "/")
                    .map((n) => (
                      <Link
                        key={n.href}
                        href={n.href}
                        onClick={handleMobileLinkClick}
                        className="block text-lg font-medium text-zinc-700 dark:text-zinc-200 hover:text-red-600 dark:hover:text-amber-400 transition-colors"
                      >
                        {n.label}
                      </Link>
                    ))}

                  <Separator className="bg-zinc-200 dark:bg-zinc-700" />

                  {/* Mobile Session */}
                  {session ? (
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 p-3 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
                        <Avatar className="w-10 h-10">
                          {session.user?.image ? (
                            <AvatarImage src={session.user.image} alt={session.user?.name || "User"} />
                          ) : (
                            <AvatarFallback>{(session.user?.name || "U").charAt(0)}</AvatarFallback>
                          )}
                        </Avatar>
                        <div>
                          <p className="text-sm text-zinc-600 dark:text-zinc-300 mb-1">{session.user?.email}</p>
                          <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{session.user?.name}</p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Link href="/profile" onClick={handleMobileLinkClick}>
                          <Button variant="outline" className="w-full">Profile</Button>
                        </Link>
                        <Link href="/privacy-policy" onClick={handleMobileLinkClick}>
                          <Button variant="ghost" className="w-full">Privacy Policy</Button>
                        </Link>
                        <Link href="/terms-and-conditions" onClick={handleMobileLinkClick}>
                          <Button variant="ghost" className="w-full">Terms & Conditions</Button>
                        </Link>
                        <Button
                          variant="outline"
                          onClick={() => {
                            signOut()
                            handleMobileLinkClick()
                          }}
                          className="w-full"
                        >
                          Sign out
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <Button
                        onClick={() => {
                          signIn("google")
                          handleMobileLinkClick()
                        }}
                        className="w-full font-semibold rounded-full bg-gradient-to-r from-red-500 to-amber-600 hover:from-red-600 hover:to-amber-700 text-white shadow-lg shadow-red-500/30 hover:shadow-red-500/50 transition-all"
                      >
                        Get Started
                      </Button>
                      <p className="text-xs text-center text-zinc-500 dark:text-zinc-400">Sign in to access your projects and dashboard</p>
                    </div>
                  )}
                </div>

                {/* Mobile Footer */}
                <div className="py-4 border-t border-zinc-200 dark:border-zinc-700 px-4">
                  <p className="text-xs text-center text-zinc-500 dark:text-zinc-400">© 2024 Punjab Tech. All rights reserved.</p>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

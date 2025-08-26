"use client"

import Link from "next/link"
import { useSession, signIn, signOut } from "next-auth/react"
import { Menu, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { ThemeToggle } from "@/components/ThemeToggle"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

const nav = [
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
]

export function AdvancedNavbar() {
  const { data: session } = useSession()

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200/40 dark:border-zinc-800/40 bg-white/70 dark:bg-zinc-900/70 backdrop-blur-xl shadow-md supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-zinc-900/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 font-bold text-lg">
          <div className="rounded-xl bg-gradient-to-r from-red-500 to-amber-600 p-2 shadow-md shadow-red-500/30">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <span className="bg-gradient-to-r from-red-500 via-orange-500 to-amber-600 bg-clip-text text-transparent font-extrabold tracking-wide">
            Jot1ko
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((n) => (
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
          {session ? (
            <div className="flex items-center gap-3">
              <span className="text-sm text-zinc-600 dark:text-zinc-300">Welcome back!</span>
              <Button 
                variant="outline" 
                onClick={() => signOut()} 
                className="font-medium border-zinc-300 dark:border-zinc-600 text-zinc-700 dark:text-zinc-200 hover:border-red-500 hover:text-red-600 dark:hover:text-amber-400 transition-all"
              >
                Sign out
              </Button>
            </div>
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
          <Sheet>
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
              className="w-80 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-xl border-l border-zinc-200 dark:border-zinc-700"
            >
              <div className="flex flex-col gap-6 pt-8">
                
                {/* Mobile Logo */}
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-gradient-to-r from-red-500 to-amber-600 p-2 shadow-md shadow-red-500/30">
                    <Sparkles className="h-4 w-4 text-white" />
                  </div>
                  <span className="font-bold text-lg bg-gradient-to-r from-red-500 to-amber-600 bg-clip-text text-transparent">
                    Jot1ko
                  </span>
                </div>

                <Separator className="bg-zinc-200 dark:bg-zinc-700" />

                {/* Mobile Links */}
                {nav.map((n) => (
                  <Link 
                    key={n.href} 
                    href={n.href} 
                    className="text-base font-medium text-zinc-700 dark:text-zinc-200 hover:text-red-600 dark:hover:text-amber-400 transition-colors"
                  >
                    {n.label}
                  </Link>
                ))}

                <Separator className="bg-zinc-200 dark:bg-zinc-700" />

                {/* Mobile Session */}
                {session ? (
                  <div className="space-y-3">
                    <p className="text-sm text-zinc-600 dark:text-zinc-300">Welcome back!</p>
                    <Button 
                      variant="outline" 
                      onClick={() => signOut()} 
                      className="w-full border-zinc-300 dark:border-zinc-600 text-zinc-700 dark:text-zinc-200 hover:border-red-500 hover:text-red-600 dark:hover:text-amber-400 transition-colors"
                    >
                      Sign out
                    </Button>
                  </div>
                ) : (
                  <Button 
                    onClick={() => signIn("google")} 
                    className="w-full font-semibold rounded-full bg-gradient-to-r from-red-500 to-amber-600 hover:from-red-600 hover:to-amber-700 text-white shadow-lg shadow-red-500/30 hover:shadow-red-500/50 transition-all"
                  >
                    Get Started
                  </Button>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

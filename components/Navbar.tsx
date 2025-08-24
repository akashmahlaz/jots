"use client"

import Link from "next/link"
import { useSession, signIn, signOut } from "next-auth/react"
import { Menu, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { ThemeToggle } from "@/components/ThemeToggle"
import { Separator } from "@/components/ui/separator"

const nav = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#pricing", label: "Pricing" },
  { href: "#contact", label: "Contact" },
]

export function Navbar() {
  const { data: session } = useSession()

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/70 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="group flex items-center gap-2 font-semibold">
          <Sparkles className="size-5 text-primary transition-transform group-hover:scale-110" />
          <span className="tracking-tight">Nova Digital</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-primary/70 after:transition-all hover:after:w-full"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          {session ? (
            <Button variant="outline" onClick={() => signOut()}>Log out</Button>
          ) : (
            <Button variant="outline" onClick={() => signIn("google")}>Sign in</Button>
          )}
          <Button className="hidden lg:inline-flex bg-[--primary] text-[--primary-foreground] shadow-sm">
            Get proposal
          </Button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="rounded-full">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <div className="flex flex-col gap-4 pt-8">
                {nav.map((n) => (
                  <Link key={n.href} href={n.href} className="text-base font-medium">
                    {n.label}
                  </Link>
                ))}
                <Separator />
                <div className="grid gap-2">
                  {session ? (
                    <Button variant="secondary" onClick={() => signOut()}>Log out</Button>
                  ) : (
                    <Button variant="secondary" onClick={() => signIn("google")}>Sign in</Button>
                  )}
                  <Button>Get proposal</Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

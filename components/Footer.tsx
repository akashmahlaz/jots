import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t">
      <div className="container mx-auto px-4 py-10 grid gap-6 md:grid-cols-3">
        <div>
          <p className="font-semibold">Nova Digital</p>
          <p className="text-sm text-muted-foreground">Design, engineering, and growth under one roof.</p>
        </div>
        <div className="grid grid-cols-2 gap-6 text-sm">
          <div className="space-y-2">
            <p className="font-medium">Company</p>
            <Link href="#work" className="text-muted-foreground hover:text-foreground">Work</Link><br />
            <Link href="#services" className="text-muted-foreground hover:text-foreground">Services</Link><br />
            <Link href="#process" className="text-muted-foreground hover:text-foreground">Process</Link>
          </div>
          <div className="space-y-2">
            <p className="font-medium">Contact</p>
            <Link href="#contact" className="text-muted-foreground hover:text-foreground">Get proposal</Link><br />
            <Link href="mailto:hello@example.com" className="text-muted-foreground hover:text-foreground">Email</Link>
          </div>
        </div>
        <div className="text-sm text-muted-foreground md:text-right">© {new Date().getFullYear()} Nova Digital</div>
      </div>
    </footer>
  )
}

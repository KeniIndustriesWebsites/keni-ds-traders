import Link from "next/link"
import { Button } from "@/components/ui/button"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/contact", label: "Contact" },
]

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-xl dark:bg-background/60">
      <div className="container mx-auto px-4 py-4">
        <nav className="flex items-center justify-between rounded-full border border-border/70 bg-card/90 px-6 py-3 shadow-lg shadow-black/5 dark:bg-card/50">
          <Link href="/" className="text-lg font-semibold tracking-tight">
            DS Traders
          </Link>

          <div className="hidden md:flex items-center gap-6 text-sm font-medium">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="text-foreground/80 transition-colors hover:text-primary"
              >
                {label}
              </Link>
            ))}
          </div>

          <Button asChild className="rounded-full bg-primary text-primary-foreground border-0 shadow-md shadow-primary/30 hover:bg-primary/90">
            <Link href="/contact">Get a quote</Link>
          </Button>
        </nav>
      </div>
    </header>
  )
}

"use client"

import Link from "next/link"
import Image from "next/image"
import { Menu } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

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
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo.png" alt="DS Traders" width={32} height={32} className="rounded" />
            <span className="text-lg font-semibold tracking-tight sm:inline">DS Traders</span>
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
          <div className="hidden md:block">
            <Button asChild className="rounded-full bg-primary text-primary-foreground border-0 shadow-md shadow-primary/30 hover:bg-primary/90">
              <Link href="/contact">Get a quote</Link>
            </Button>
          </div>

          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full border-border/70 text-foreground"
                >
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Open navigation menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="border-border/70 bg-card/95 p-6">
                <div className="space-y-6">
                  <Link href="/" className="flex items-center gap-2">
                    <Image src="/logo.png" alt="DS Traders" width={32} height={32} className="rounded" />
                    <span className="text-lg font-semibold md:hidden">DS Traders</span>
                  </Link>
                  <div className="flex flex-col gap-4 text-sm font-medium">
                    {navLinks.map(({ href, label }) => (
                      <Link key={href} href={href} className="text-foreground/80">
                        {label}
                      </Link>
                    ))}
                  </div>
                  <Button asChild className="w-full rounded-full bg-primary text-primary-foreground">
                    <Link href="/contact">Get a quote</Link>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </div>
    </header>
  )
}

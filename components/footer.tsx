import Link from "next/link"

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border/60 bg-card text-foreground/80">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="space-y-3">
            <h3 className="text-xl font-semibold text-foreground">DS Traders</h3>
            <p className="text-sm text-foreground/70 leading-relaxed">
              Trader and importer for forging, die casting, and ancillary equipment. IEC registered & MSME recognized.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground/90">Navigation</h4>
            <ul className="space-y-3 text-sm text-foreground/70">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-primary transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground/90">Compliance</h4>
            <ul className="space-y-3 text-sm text-foreground/70">
              <li>IEC Registered Importer</li>
              <li>MSME Micro Enterprise</li>
              <li>Proprietorship Registered</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground/90">Contact</h4>
            <ul className="space-y-3 text-sm text-foreground/70">
              <li>tradersds@hotmail.com</li>
              <li>8091516328</li>
              <li>Baijnath, Kangra, HP, India</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-border/50 text-xs text-foreground/60 text-center">
          © {new Date().getFullYear()} DS Traders. All rights reserved. Owner: Dawa Singe.
        </div>
        <div className="mt-4 text-xs text-foreground/60 text-center">
          <strong>IMPORTANT – LEGAL NOTE:</strong> DS Traders is a trading and supply firm. Product images and descriptions are indicative only. Manufacturing ownership and specifications belong to respective manufacturers.
        </div>
      </div>
    </footer>
  )
}

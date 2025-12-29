import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Mail, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function Contact() {
  return (
    <main className="min-h-screen pb-20">
      <Navbar />
      <section className="container mx-auto px-4 pt-6 pb-24 md:pt-12">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-secondary/40 px-3 py-1 text-xs font-semibold text-secondary-foreground mb-6">
            Contact
          </div>
          <h1 className="text-4xl md:text-5xl font-semibold mb-4">Get in Touch</h1>
          <p className="text-xl text-foreground/70">For product inquiries, technical discussions, or sourcing support, please contact us.</p>
          <div className="mt-4 text-base text-foreground/80 font-medium">DS Traders<br />Trader & Supplier of Industrial Hydraulic Machinery</div>
          <div className="mt-2 text-sm text-foreground/70">
            📍 Location: Baijnath, Kangra, Himachal Pradesh, India<br />
            📧 Email: tradersds@hotmail.com<br />
            📱 Mobile: 8091516328
          </div>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button asChild className="rounded-full bg-primary text-primary-foreground px-8 hover:bg-primary/90">
              <a href="mailto:tradersds@hotmail.com?subject=Enquiry%20-%20DS%20Traders">Email us</a>
            </Button>
            <Button asChild variant="outline" className="rounded-full border-foreground/20 bg-white/70 text-foreground px-8">
              <Link href="/products">Browse products</Link>
            </Button>
          </div>
          <div className="mt-6 text-sm text-foreground/70">Please share your application details, capacity requirements, and preferred timelines for accurate assistance.</div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div className="space-y-6">
            <Card className="rounded-3xl border-white/60 bg-white/80 shadow-lg">
              <CardHeader>
                <CardTitle>Contact details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-primary text-primary-foreground rounded-2xl flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-bold text-lg">Email</h3>
                    <p className="text-muted-foreground">tradersds@hotmail.com</p>
                    <p className="text-xs text-muted-foreground mt-2">Typical response time: 24–48 hours.</p>
                    <h3 className="font-bold text-lg mt-4">Mobile</h3>
                    <p className="text-muted-foreground">8091516328</p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-primary text-primary-foreground rounded-2xl flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-bold text-lg">Location</h3>
                    <p className="text-muted-foreground">
                      Shop No. B-1, Village Chaugan,
                      <br />
                      Bir (Lily Tibetan Area), Baijnath,
                      <br />
                      District Kangra, Himachal Pradesh – 176077
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-3xl border-white/60 bg-white/80 shadow-lg">
              <CardHeader>
                <CardTitle>What to include in your enquiry</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                    Machine type (forging press, die casting, heater, trim press, etc.)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                    Alloy and part details (drawing/photo if available)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                    Target production rate and automation preference
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                    Utilities available (power, air, cooling) and delivery location
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="bg-white/70 rounded-3xl overflow-hidden border border-white/60 shadow-lg">
            <iframe
              title="DS Traders location map"
              src="https://www.google.com/maps?q=Shop%20No.%20B-1%2C%20Village%20Chaugan%2C%20Bir%20%28Lily%20Tibetan%20Area%29%2C%20Baijnath%2C%20District%20Kangra%2C%20Himachal%20Pradesh%20%E2%80%93%20176077%2C%20India&output=embed"
              className="h-[420px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}

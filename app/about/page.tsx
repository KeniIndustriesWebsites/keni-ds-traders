import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ShieldCheck, FileText, Factory, Handshake } from "lucide-react"

export default function About() {
  return (
    <main className="min-h-screen pb-20">
      <Navbar />
      <section className="container mx-auto px-4 pt-6 pb-24 md:pt-12">
        <div className="max-w-5xl mx-auto">
          <div className="rounded-4xl border border-border/60 bg-white/90 p-10 shadow-[0_30px_80px_rgba(45,32,15,0.12)]">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-secondary/40 px-3 py-1 text-xs font-semibold text-secondary-foreground">
                Company
              </div>
              <h1 className="text-4xl md:text-5xl font-semibold">About DS Traders</h1>
              <p className="text-lg text-foreground/70 leading-relaxed">
                DS Traders is an IEC-registered trading enterprise and MSME-recognized micro business engaged in the sourcing and supply of industrial hydraulic machinery. Our role is to act as a commercial and technical bridge between end-users and reputed machine manufacturers.
                <br />
                We assist customers by understanding application requirements, coordinating with suitable suppliers, and ensuring smooth procurement through documentation, logistics coordination, and delivery support.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold text-foreground/70">
              {["IEC Registered", "MSME Micro Enterprise", "Trader & Supplier"].map((chip) => (
                <Badge key={chip} variant="secondary" className="rounded-full">
                  {chip}
                </Badge>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="rounded-3xl border-white/60 bg-white/80 shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center">
                  <Factory className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>What We Do</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-foreground/70 leading-relaxed">
                <ul className="list-disc pl-5 space-y-1">
                  <li>Source machines from trusted domestic and overseas suppliers</li>
                  <li>Match machines to customer process requirements</li>
                  <li>Coordinate commercial terms, documentation, and logistics</li>
                  <li>Support customers with spares and tooling procurement</li>
                </ul>
              </CardContent>
            </Card>
            <Card className="rounded-3xl border-white/60 bg-white/80 shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>What We Do NOT Do</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-foreground/70 leading-relaxed">
                <ul className="list-disc pl-5 space-y-1">
                  <li>We do not manufacture machines</li>
                  <li>We do not claim OEM ownership</li>
                  <li>We do not provide misleading branding</li>
                </ul>
                <div className="mt-2 text-xs text-foreground/60">This transparency allows customers to engage with confidence.</div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="rounded-3xl border-white/60 bg-white/80 shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center">
                  <Factory className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>What we focus on</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-foreground/70 leading-relaxed">
                Metal forging and die casting equipment, auxiliary machines that support the line, and practical spares
                planning to reduce downtime.
              </CardContent>
            </Card>

            <Card className="rounded-3xl border-white/60 bg-white/80 shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>How we help</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-foreground/70 leading-relaxed">
                We align on specifications, shortlist options, and keep documentation clear so procurement and
                production teams can move fast and confidently.
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="rounded-3xl border-white/60 bg-white/80 shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Compliance mindset</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-foreground/70 leading-relaxed">
                We operate with an IEC registration and MSME recognition, and we prioritize transparent communication
                around timelines, documentation, and condition.
              </CardContent>
            </Card>

            <Card className="rounded-3xl border-white/60 bg-white/80 shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center">
                  <Handshake className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Long-term partnerships</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-foreground/70 leading-relaxed">
                We aim to be a dependable sourcing partner—helping you scale production with better equipment decisions
                and smoother procurement.
              </CardContent>
            </Card>
          </div>

          <div className="mt-14 space-y-5 text-lg text-foreground/70 leading-relaxed">
            <p>
              If you’re evaluating a new machine purchase, it helps to share: alloy, part drawing or photo, target
              output, preferred automation, and available utilities (power, air, cooling). With that, we can point you
              toward appropriate machine categories and spec ranges.
            </p>
            <p>
              Explore our product catalog to see typical machine types we support, then reach out to start a quotation.
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}

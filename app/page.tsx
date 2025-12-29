import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowUpRight, Sparkles, ShieldCheck, Globe, Package, CircuitBoard, Workflow, Wrench } from "lucide-react"
import Link from "next/link"
import { products } from "@/lib/products"

export default function Home() {
  const featured = products.slice(0, 6)

  return (
    <main className="min-h-screen pb-20">
      <Navbar />

      {/* HERO SECTION */}
      <section className="container mx-auto px-4 pt-8 md:pt-12">
        <div className="relative overflow-hidden rounded-[36px] border border-border/50 bg-white/95 p-10 shadow-[0_20px_80px_rgba(45,32,15,0.12)] backdrop-blur-xl dark:bg-black/60">
          <div className="absolute inset-0 -z-10">
            <div className="absolute -top-16 -right-20 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
            <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-secondary/30 blur-3xl" />
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-secondary/40 px-4 py-1 text-xs font-semibold text-secondary-foreground">
                <Sparkles className="h-3.5 w-3.5 text-primary" /> IEC Registered • MSME Micro Enterprise
              </div>
              <div className="space-y-6">
                <h1 className="text-4xl md:text-6xl font-semibold leading-tight text-balance">
                  Trusted Trader & Supplier of Industrial Hydraulic Machinery
                </h1>
                <p className="text-lg text-foreground/70">
                  DS Traders is a professionally managed trading and supply firm specializing in hydraulic presses, forging machinery, die casting support equipment, and industrial ancillary systems. We work with verified manufacturers and OEM suppliers to deliver reliable machinery solutions to Indian and international customers.
                </p>
                <p className="text-base text-foreground/80">
                  <strong>We do not manufacture machines</strong> — we source, supply, and support the right equipment for your application.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button asChild size="lg" className="rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 hover:bg-primary/90">
                  <Link href="/products">View Product Range</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="rounded-full border-foreground/20 bg-white/60 text-foreground">
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-6 text-left text-sm">
                {[
                  { label: "Forging & Metal Forming Machinery", value: "Forging Presses, Trimming Presses" },
                  { label: "Die Casting Support Equipment", value: "Trimming Presses, Automation" },
                  { label: "Hydraulic Systems & Power Units", value: "Power Packs, Cylinders" },
                  { label: "Spares, Tooling & Accessories", value: "Dies, Spares, Wear Parts" },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-2xl border border-border/60 bg-card/80 p-4">
                    <p className="text-xs text-foreground/70">{stat.label}</p>
                    <p className="text-base font-semibold">{stat.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="rounded-[28px] border border-border/40 bg-primary/95 p-8 text-primary-foreground shadow-2xl">
                <p className="text-sm uppercase tracking-[0.4em] text-primary-foreground/70 mb-4">Pipeline snapshot</p>
                <div className="space-y-6">
                  {["Hydraulic forging press", "HPDC line", "Induction billet heater"].map((item, idx) => (
                    <div key={item} className="flex items-center justify-between border-b border-primary-foreground/30 pb-4 last:border-b-0 last:pb-0">
                      <div>
                        <p className="text-base font-semibold">{item}</p>
                        <p className="text-xs text-primary-foreground/80">Status: {idx === 0 ? "Docs" : idx === 1 ? "In transit" : "Spec"}</p>
                      </div>
                      <Badge className="rounded-full border border-primary-foreground/40 bg-transparent text-primary-foreground">
                        {idx === 0 ? "Ready" : idx === 1 ? "Shipping" : "Scoping"}
                      </Badge>
                    </div>
                  ))}
                </div>
                <div className="mt-8 rounded-2xl border border-primary-foreground/30 bg-primary-foreground/10 p-4">
                  <p className="text-xs text-primary-foreground/70">Current focus</p>
                  <p className="text-lg font-semibold">Closed-die forging + HPDC expansion</p>
                </div>
              </div>
              <div className="absolute -bottom-10 -right-4 hidden lg:block rounded-2xl border border-white/60 bg-white/80 px-4 py-3 text-xs font-medium text-foreground shadow-lg">
                <p>Live updates every milestone</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-24">
        <div className="flex flex-col gap-4 mb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-foreground/60">Capabilities</p>
            <h2 className="text-3xl md:text-4xl font-semibold">Why teams plug us into their procurement stack</h2>
          </div>
          <p className="max-w-xl text-sm text-foreground/70">
            From pre-qualification to installation readiness, our team keeps a multi-color view on sourcing, logistics, and
            spares so you don’t have to.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "Specification clarity", body: "We translate application details into sourcing-ready specs and documentation templates.", Icon: ShieldCheck },
            { title: "Global supplier mesh", body: "Access vetted partners across India, Europe, and East Asia with on-ground inspection support.", Icon: Globe },
            { title: "Aftercare bias", body: "Spares, tooling, and consumables planning baked into every proposal to reduce downtime.", Icon: Package },
          ].map(({ title, body, Icon }) => (
            <Card key={title} className="rounded-3xl border-white/60 bg-white/80 shadow-lg shadow-primary/10">
              <CardHeader className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                  <Icon className="h-5 w-5" />
                </div>
                <CardTitle className="text-xl font-semibold">{title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-foreground/70 leading-relaxed">{body}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 py-24">
        <div className="rounded-4xl border border-white/60 bg-white/80 px-6 py-12 shadow-xl">
          <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-foreground/60">Flow</p>
              <h2 className="text-3xl font-semibold mb-4">From inquiry to installation-ready</h2>
              <p className="text-sm text-foreground/70">
                We keep teams in sync with milestone recaps, checklists, and logistics snapshots.
              </p>
            </div>
            <div className="grid gap-4">
              {[
                { step: "01", title: "Technical intake", body: "Part, alloy, locking force/tonnage, automation preference, utilities." },
                { step: "02", title: "Shortlisting", body: "Supplier outreach, inspection media, compliance paperwork, landed cost visibility." },
                { step: "03", title: "Commissioning readiness", body: "Shipping coordination, install prep, spares and tooling pack." },
              ].map((item, idx) => (
                <div key={item.step} className="flex gap-4 rounded-3xl border border-border/70 bg-card/70 p-5">
                  <div className="text-xs font-semibold text-foreground/60">{item.step}</div>
                  <div className="space-y-1">
                    <p className="text-base font-semibold">{item.title}</p>
                    <p className="text-sm text-foreground/70">{item.body}</p>
                  </div>
                  <div className="ml-auto hidden sm:block rounded-full border border-border/60 p-2 text-primary">
                    {idx === 0 ? <Workflow className="h-4 w-4" /> : idx === 1 ? <CircuitBoard className="h-4 w-4" /> : <Wrench className="h-4 w-4" />}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-24">
        <div className="flex flex-col gap-4 mb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-foreground/60">Equipment focus</p>
            <h2 className="text-3xl md:text-4xl font-semibold">Popular product requests</h2>
          </div>
          <Button asChild variant="outline" className="rounded-full border-foreground/20 bg-white/70 text-foreground">
            <Link href="/products">View full catalog</Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((p) => (
            <Card key={p.id} className="rounded-3xl border-white/60 bg-white/80 shadow-lg">
              <CardHeader className="space-y-4">
                <Badge variant="secondary" className="w-fit rounded-full text-xs">
                  {p.category}
                </Badge>
                <CardTitle className="text-xl font-semibold leading-tight">{p.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-foreground/70">
                <p>{p.summary}</p>
                <div className="flex flex-wrap gap-2">
                  {p.highlights.slice(0, 3).map((h) => (
                    <Badge key={h} variant="outline" className="rounded-full border-primary/30 text-primary bg-primary/5">
                      {h}
                    </Badge>
                  ))}
                </div>
                <Button asChild variant="ghost" className="px-0 text-primary hover:text-primary">
                  <Link href="/products">Detail sheet</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 py-20">
        <div className="rounded-4xl border border-white/70 bg-primary px-8 py-14 text-primary-foreground shadow-2xl">
          <div className="grid gap-8 md:grid-cols-[2fr_1fr] md:items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-primary-foreground/80">Next step</p>
              <h2 className="mt-4 text-3xl md:text-4xl font-semibold">Ready to modernize your shop floor?</h2>
              <p className="mt-4 text-sm text-primary-foreground/80">
                Send your requirement pack and we will outline machine matches, documentation needs, and lead time expectations.
              </p>
            </div>
            <div className="flex flex-col gap-3 md:items-end">
              <Button asChild size="lg" className="rounded-full bg-white text-primary">
                <Link href="/contact">Talk to DS Traders</Link>
              </Button>
              <Button asChild variant="outline" className="rounded-full border-white/60 text-primary-foreground hover:bg-primary-foreground/10">
                <Link href="/products">Browse catalog</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

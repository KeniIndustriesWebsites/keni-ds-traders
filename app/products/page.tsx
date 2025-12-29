"use client"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

import { products } from "@/lib/products"
import { useState } from "react"


const CATEGORY_ORDER = ["Forging", "Die Casting", "Ancillary", "Spares & Tooling"] as const
const CATEGORY_OPTIONS = ["All", ...CATEGORY_ORDER]


export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All")
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory)

  return (
    <main className="min-h-screen pb-20">
      <Navbar />
      <section className="container mx-auto px-4 pt-6 pb-24 md:pt-12">
        <div className="mb-16 rounded-4xl border border-border/60 bg-white/95 p-10 shadow-[0_30px_80px_rgba(45,32,15,0.12)] backdrop-blur-xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-4 max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-secondary/40 px-3 py-1 text-xs font-semibold text-secondary-foreground">
                Catalog
              </div>
              <div className="space-y-3">
                <h1 className="text-4xl md:text-5xl font-semibold">Machine catalog & sourcing notes</h1>
                <p className="text-lg text-foreground/70">
                  These are the most requested machine families across forging and die casting programs. Each request is
                  tailored to alloy, part geometry, locking force/tonnage, automation, and utilities.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 text-xs font-medium text-foreground/70">
                {["Lead time guidance", "Spec alignment support", "Spares & consumables pack"].map((chip) => (
                  <span key={chip} className="rounded-full border border-border/60 bg-card/80 px-3 py-2">
                    {chip}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
                <Link href="/contact">Request a quotation</Link>
              </Button>
              <Button asChild variant="outline" className="rounded-full border-foreground/20 bg-white/70 text-foreground">
                <Link href="/contact">Share requirement sheet</Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 mb-8">
          <label htmlFor="category-select" className="text-sm font-medium text-foreground/80">
            Filter by category:
          </label>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger id="category-select" className="min-w-[180px]">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              {CATEGORY_OPTIONS.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProducts.length === 0 ? (
            <div className="col-span-full text-center text-foreground/60 py-12">
              No products found for this category.
            </div>
          ) : (
            filteredProducts.map((p) => (
              <Card key={p.id} className="rounded-3xl border-white/60 bg-white/80 shadow-lg">
                <div className="px-6 pt-6">
                  {p.image ? (
                    <div className="h-[300px] overflow-hidden rounded-2xl border border-border/60 bg-muted/50">
                      <img
                        src={p.image}
                        alt={`${p.title} image`}
                        className="h-full w-full object-contain"
                      />
                    </div>
                  ) : (
                    <div className="aspect-video rounded-2xl border border-dashed border-border/70 bg-muted/40 flex items-center justify-center text-xs text-muted-foreground">
                      Image placeholder
                    </div>
                  )}
                </div>
                <CardHeader className="space-y-3 pt-4">
                  <CardTitle className="text-xl font-semibold">{p.title}</CardTitle>
                  <p className="text-sm text-foreground/70 leading-relaxed">{p.summary}</p>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-foreground/60">Highlights</p>
                    <ul className="space-y-2">
                      {p.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2 text-sm">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-medium text-foreground/60">Typical use cases</p>
                    <div className="flex flex-wrap gap-2">
                      {p.typicalUseCases.slice(0, 3).map((u) => (
                        <Badge key={u} variant="outline" className="rounded-full border-primary/30 bg-primary/5 text-primary">
                          {u}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Button asChild className="rounded-full w-fit bg-primary text-primary-foreground hover:bg-primary/90">
                    <Link href="/contact">Enquire</Link>
                  </Button>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </section>
      <Footer />
    </main>
  )
}

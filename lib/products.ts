export type ProductCategory = "Forging" | "Die Casting" | "Ancillary" | "Spares & Tooling"

export type Product = {
  id: string
  title: string
  category: ProductCategory
  summary: string
  highlights: string[]
  typicalUseCases: string[]
  image: string
}

// Product catalog is intentionally generic and written originally.
// It reflects commonly traded equipment in forging and die casting lines.
export const products: Product[] = [
  {
    id: "hydraulic-forging-press",
    title: "Hydraulic Forging Press",
    category: "Forging",
    summary:
      "High-force presses used for controlled deformation and repeatable forging cycles—well-suited for large parts and precision work.",
    highlights: ["High tonnage options", "Programmable stroke/pressure", "Consistent part quality"],
    typicalUseCases: ["Closed-die forging", "Preform operations", "Precision forging"],
    image: "https://macrodynepress.com/wp-content/uploads/2021/02/6243aed1dbea865c02e45bc6a0805d65.png",
  },
  {
    id: "power-hammer",
    title: "Power / Pneumatic Hammer",
    category: "Forging",
    summary:
      "Impact-based forging equipment for shaping hot metal quickly—commonly used for open-die and certain die-forging operations.",
    highlights: ["High-impact forming", "Simple setup", "Good for varied jobs"],
    typicalUseCases: ["Open-die forging", "Blacksmithing & job shops", "Preforming"],
    image: "https://www.bosch-pt.co.in/in/en/ocsmedia/1291-54/application-image/full/pneumatic-chisel-hammer-industrial-pneumatic-chisel-hammer-0607560500.png",
  },
  {
    id: "upsetter-heading-machine",
    title: "Upsetter / Heading Machine",
    category: "Forging",
    summary:
      "Dedicated equipment to form heads and upset sections of bars/rods with high repeatability for production parts.",
    highlights: ["Excellent repeatability", "High output", "Designed for bar/rod feed"],
    typicalUseCases: ["Bolt and rivet heading", "Axle and shaft ends", "Forged blanks"],
    image: "https://s.alicdn.com/@sc04/kf/H36146b631e0e4059ae433a616da04f49C/High-Capacity-Six-Station-Hexagon-Nut-Making-Machine-Upsetter-Forging-Machine-Header-Machine.jpg",
  },
  {
    id: "cold-chamber-hpdc",
    title: "Cold-Chamber Die Casting Machine (HPDC)",
    category: "Die Casting",
    summary:
      "High-pressure die casting machines typically used where the molten metal is ladled into a shot sleeve before injection.",
    highlights: ["Wide locking-force range", "Automation ready", "Process monitoring options"],
    typicalUseCases: ["Aluminium die casting", "Magnesium parts", "Structural castings"],
    image: "https://cdn.zitai.com/comm/upimage/p-151002-07564.jpg",
  },
  {
    id: "hot-chamber-hpdc",
    title: "Hot-Chamber Die Casting Machine",
    category: "Die Casting",
    summary:
      "Die casting machines designed for rapid cycles where the injection mechanism is immersed—often used for lower melting-point alloys.",
    highlights: ["Short cycle times", "High repeatability", "Compact footprint options"],
    typicalUseCases: ["Zinc die casting", "Small to mid-size parts", "High-volume components"],
    image: "https://cdn.zitai.com/comm/upimage/p-220426-09831.webp",
  },
  {
    id: "induction-billet-heater",
    title: "Induction Billet Heater",
    category: "Ancillary",
    summary:
      "Fast, controllable heating for billets/bars to support stable forging temperatures and throughput.",
    highlights: ["Rapid heating", "Temperature control", "Efficient energy use"],
    typicalUseCases: ["Forging line heating", "Billet preheating", "Bar-end heating"],
    image: "https://www.electrotherment.com/public/Products/15_41.jpg",
  },
  {
    id: "shot-sleeves-plungers",
    title: "Shot Sleeves, Plungers & Consumables",
    category: "Spares & Tooling",
    summary:
      "Critical spares and consumables for maintaining injection performance and reducing unplanned downtime.",
    highlights: ["Common sizes supported", "Wear-part focus", "Compatibility guidance"],
    typicalUseCases: ["Maintenance spares", "Performance restoration", "Downtime reduction"],
    image: "https://image.made-in-china.com/202f0j00PVZfQAdsLDqc/Die-Casting-Machine-Plunger-Sleeve.webp",
  },
]

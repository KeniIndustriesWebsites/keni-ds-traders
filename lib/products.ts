export type ProductCategory =
  | "Forging"
  | "Die Casting"
  | "Ancillary"
  | "Spares & Tooling"

export type Product = {
  id: string
  title: string
  category: ProductCategory
  summary: string
  highlights: string[]
  typicalUseCases: string[]
  image: string
}

export const products: Product[] = [
  // ===== EXISTING PRODUCTS (UNCHANGED) =====
  {
    id: "hydraulic-forging-press",
    title: "Hydraulic Forging Press",
    category: "Forging",
    summary:
      "Heavy-duty hydraulic presses engineered for hot and warm forging operations, offering controlled force application and consistent deformation for precision components.",
    highlights: [
      "Wide tonnage range availability",
      "Programmable pressure and stroke control",
      "Robust frame for continuous industrial use",
    ],
    typicalUseCases: [
      "Closed-die forging",
      "Open-die forging",
      "Automotive and industrial forged components",
    ],
    image:
      "https://www.anyanghammer.com/d/file/2020-11-26/b1cb64bc74988a1ca623293d8d18a3ef.jpg",
  },

  {
    id: "hydraulic-trimming-press",
    title: "Hydraulic Trimming Press",
    category: "Forging",
    summary:
      "Precision hydraulic presses designed for flash trimming and finishing operations after forging or casting processes.",
    highlights: [
      "High rigidity construction",
      "Accurate trimming force control",
      "Suitable for automated lines",
    ],
    typicalUseCases: [
      "Forged component trimming",
      "Die-cast part flash removal",
      "Post-forging finishing operations",
    ],
    image:
      "https://5.imimg.com/data5/RM/MA/MY-379605/trimming-press.jpg",
  },

  {
    id: "die-casting-trimming-press",
    title: "Die Casting Trimming Press",
    category: "Die Casting",
    summary:
      "Hydraulic presses developed specifically for trimming and deflashing aluminium and zinc die-cast components.",
    highlights: [
      "Fast cycle operation",
      "Consistent trimming accuracy",
      "Designed for high-volume production",
    ],
    typicalUseCases: [
      "Aluminium die casting trimming",
      "Zinc die casting components",
      "Mass-production casting lines",
    ],
    image:
      "https://www.giessereilexikon.com/uploads/tx_d3ency/4216-1.png",
  },

  {
    id: "hydraulic-power-pack",
    title: "Hydraulic Power Pack Unit",
    category: "Ancillary",
    summary:
      "Custom-built hydraulic power pack units supplying controlled hydraulic power for presses, automation systems, and industrial machinery.",
    highlights: [
      "Custom pressure and flow configurations",
      "Energy-efficient design",
      "Industrial-grade components",
    ],
    typicalUseCases: [
      "Hydraulic press operation",
      "Industrial automation systems",
      "Special-purpose hydraulic machinery",
    ],
    image:
      "https://www.hydrastore.co.uk/public/uploads/waste-management-compaction-and-bailers-1.jpg",
  },

  {
    id: "hydraulic-cylinder",
    title: "Industrial Hydraulic Cylinders",
    category: "Ancillary",
    summary:
      "High-performance hydraulic cylinders designed for heavy-load applications across forging, molding, and industrial machinery.",
    highlights: [
      "Custom bore and stroke options",
      "High load-bearing capacity",
      "Durable sealing systems",
    ],
    typicalUseCases: [
      "Hydraulic presses",
      "Material handling equipment",
      "Industrial automation",
    ],
    image:
      "https://5.imimg.com/data5/SELLER/Default/2022/1/HH/AC/AH/36749232/industrial-hydraulic-cylinder.jpg",
  },

  {
    id: "forging-dies-tooling",
    title: "Forging Dies & Tooling",
    category: "Spares & Tooling",
    summary:
      "Precision-engineered forging dies and tooling solutions designed to ensure dimensional accuracy and long service life.",
    highlights: [
      "Application-specific die design",
      "High-strength tool steels",
      "Optimized for longer die life",
    ],
    typicalUseCases: [
      "Closed-die forging",
      "Automotive component production",
      "Heavy engineering forgings",
    ],
    image:
      "https://www.forgedproduct.com/images/die-manchining.jpg",
  },

  {
    id: "hydraulic-spares",
    title: "Hydraulic Spares & Wear Parts",
    category: "Spares & Tooling",
    summary:
      "Essential hydraulic spares and wear parts to support preventive maintenance and minimize production downtime.",
    highlights: [
      "OEM-compatible components",
      "High wear resistance",
      "Quick replacement support",
    ],
    typicalUseCases: [
      "Press maintenance",
      "Breakdown replacement",
      "Operational efficiency improvement",
    ],
    image:
      "https://northerncrusherspares.com/wp-content/uploads/2015/09/010-scaled.jpg",
  },

  // ===== NEW: MAIN & COMMON MACHINES =====

  {
    id: "general-hydraulic-press",
    title: "Hydraulic Press",
    category: "Forging",
    summary:
      "General-purpose hydraulic presses used across forming, bending, straightening, and assembly operations in industrial environments.",
    highlights: [
      "Multi-application usability",
      "Stable hydraulic control",
      "Industrial-duty construction",
    ],
    typicalUseCases: [
      "Metal forming",
      "Straightening operations",
      "Assembly and pressing jobs",
    ],
    image:
      "https://atlantichydraulicsystems.com/wp-content/uploads/2021/10/Untitled-design-49.png",
  },

  {
    id: "compression-moulding-press",
    title: "Compression Moulding Press",
    category: "Forging",
    summary:
      "Hydraulic presses used for compression moulding of rubber, plastic, and composite components.",
    highlights: [
      "Uniform pressure distribution",
      "Reliable mould closing force",
      "Consistent cycle performance",
    ],
    typicalUseCases: [
      "Rubber moulding",
      "Plastic components",
      "Composite material processing",
    ],
    image:
      "https://4.imimg.com/data4/MA/SD/MY-165966/vacuum-compression-molding-press.jpeg",
  },

  {
    id: "deep-drawing-press",
    title: "Deep Drawing Press",
    category: "Forging",
    summary:
      "Hydraulic presses designed for deep drawing operations to form sheet metal into complex shapes.",
    highlights: [
      "Smooth drawing control",
      "Reduced material stress",
      "Suitable for sheet metal forming",
    ],
    typicalUseCases: [
      "Automotive sheet components",
      "Industrial enclosures",
      "Metal containers",
    ],
    image:
      "https://4.imimg.com/data4/VT/II/MY-832593/100-ton-deep-drawing-hydraulic-press.jpg",
  },

  {
    id: "hydraulic-press-brake",
    title: "Hydraulic Press Brake",
    category: "Forging",
    summary:
      "Hydraulic press brakes used for precise bending and forming of sheet metal components.",
    highlights: [
      "Accurate bending control",
      "Heavy-duty frame",
      "Consistent angle accuracy",
    ],
    typicalUseCases: [
      "Sheet metal fabrication",
      "Panel bending",
      "Structural components",
    ],
    image:
      "https://new.ravimachines.com/wp-content/uploads/2024/08/hydraulic-press-brake-machines-3.png",
  },

  {
    id: "hydraulic-shearing-machine",
    title: "Hydraulic Shearing Machine",
    category: "Forging",
    summary:
      "Machines used for accurate cutting and shearing of metal sheets in fabrication workshops.",
    highlights: [
      "Clean cutting action",
      "High operational safety",
      "Reliable hydraulic system",
    ],
    typicalUseCases: [
      "Sheet metal cutting",
      "Fabrication shops",
      "Industrial workshops",
    ],
    image:
      "https://tlpathakgroup.com/storage/app/public/uploads/rCm9lFErhhzSHuCZbjuQg7FN9nWcI7Y7XUuRIpW6.jpeg",
  },

  {
    id: "scrap-baling-press",
    title: "Scrap Baling Press",
    category: "Forging",
    summary:
      "Hydraulic presses used for compressing metal scrap into compact bales for recycling and transport.",
    highlights: [
      "High compression force",
      "Reduced scrap volume",
      "Suitable for heavy scrap handling",
    ],
    typicalUseCases: [
      "Metal recycling plants",
      "Manufacturing scrap management",
      "Waste handling facilities",
    ],
    image:
      "https://www.advancehydrautech.com/assets/files/product/2068391530.jpg",
  },
]


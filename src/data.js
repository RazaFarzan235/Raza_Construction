export const company = {
  name: "RAZA Construction",
  tagline: "We Build Dreams",
  established: 2024,
  phoneDisplay: "+91 77387 06673",
  phoneTel: "+917738706673",
  email: "raza.construction43@gmail.com",
  region: "Mumbai & Navi Mumbai",
  instagram: "https://www.instagram.com/raza_construction43?gwpx=ZjlpZGFwMmcyYjNv",
  whatsapp: `https://wa.me/917738706673?text=${encodeURIComponent(
    "Hello RAZA Construction, I would like to enquire about a project."
  )}`,
};

export const places = ["Khar West", "Panvel", "Nerul", "Westend", "Ghatkopar", "Saki Naka"];

export const values = [
  {
    title: "Integrity",
    text: "The scope stays clear, and progress is shared as the site moves. No finish hides an unfinished decision.",
  },
  {
    title: "Quality",
    text: "Structure and finish are held to the same standard — from shuttering and steel to marble, paint, and joinery.",
  },
  {
    title: "Client satisfaction",
    text: "A job is complete when the space is durable, functional, and ready to live or work in.",
  },
];

export const services = [
  {
    title: "Residential Construction",
    text: "Independent houses, apartments, and villas — taken from structure through to a finished home, including interiors when they are part of the scope.",
    points: ["Houses & villas", "Apartments", "Full interiors"],
  },
  {
    title: "Commercial Construction",
    text: "Offices, retail outlets, and showrooms planned for daily use and finished to a standard that can open to customers.",
    points: ["Offices", "Retail", "Showrooms"],
  },
  {
    title: "RCC Structural Works",
    text: "High-quality reinforced concrete: shuttering, steel, concrete, blockwork, and plaster — from apartment slabs to large built-up areas.",
    points: ["Shuttering", "Steel & concrete", "Block & plaster"],
  },
  {
    title: "Finishing Works",
    text: "Plastering, flooring, marble and tile, painting, false ceilings, and interior fit-outs, including modular kitchens, carpentry, and electrical work.",
    points: ["Marble & tile", "Paint & ceilings", "Kitchens & electrical"],
  },
  {
    title: "Repairs & Renovations",
    text: "Structural strengthening, waterproofing, plumbing renewal, and refurbishment for buildings and flats that need to be made sound again.",
    points: ["RCC strengthening", "Waterproofing", "Refurbishment"],
  },
];

export const trades = [
  "RCC shuttering & steel",
  "Concrete pouring",
  "Blockwork & plaster",
  "Waterproofing",
  "Marble & tile",
  "Trimix flooring",
  "Plumbing",
  "Painting",
  "False ceiling",
  "Modular kitchen",
  "Carpentry",
  "Electrical",
];

export const steps = [
  {
    n: "01",
    title: "Brief & scope",
    text: "We read the drawings, the site, and the finish you expect, then lock a scope you can follow from the first day.",
  },
  {
    n: "02",
    title: "Structure",
    text: "Shuttering, reinforcement, concrete, blockwork, and plaster — sequenced so every later finish has a sound base.",
  },
  {
    n: "03",
    title: "Finish",
    text: "Waterproofing, marble and tile, paint, ceilings, kitchens, carpentry, electrical, and plumbing, coordinated as one job.",
  },
  {
    n: "04",
    title: "Handover",
    text: "The space is checked against the scope and handed over ready to use. The finished jobs in this profile were delivered on schedule.",
  },
];

export const filters = [
  { id: "all", label: "All work" },
  { id: "ongoing", label: "In progress" },
  { id: "flagship", label: "Flagship" },
  { id: "completed", label: "Completed" },
];

export const projects = [
  {
    id: "spenta-palazzio",
    title: "Spenta Palazzio",
    location: "Saki Naka, Andheri East",
    filter: "ongoing",
    status: "In progress",
    tone: "gold",
    summary:
      "Repairing work on the residential building at Safed Pul — external plaster, exposed reinforcement, and curing of A wing.",
    scope:
      "Repairing work: external plaster, steel repair where the cover has broken away, and curing of A wing.",
    work: [
      {
        title: "Plaster repair",
        text: "External plaster is being made good — a repair band on the wall, a keyed scratch coat, and fresh plaster at the junctions.",
      },
      {
        title: "Steel repair",
        text: "Broken cover has been opened so the rusted reinforcement can be treated and built back.",
      },
      {
        title: "Curing",
        text: "Curing of A wing is underway.",
      },
    ],
    meta: [
      ["Site", "Spenta Palazzio"],
      [
        "Address",
        "CTS 832 B, Aditya Mill Compound, Safed Pul, Andheri–Kurla Road, Saki Naka, Andheri East, Mumbai",
      ],
      ["Status", "Work in progress"],
      ["On site", "Plaster repair, steel repair, and curing of A wing"],
    ],
    images: [
      {
        src: "/projects/spenta-building.jpg",
        caption: "Spenta Palazzio, Saki Naka — building view",
      },
      {
        src: "/projects/spenta-plaster.jpg",
        caption: "External plaster repair band",
      },
      {
        src: "/projects/spenta-scratch.jpg",
        caption: "Keyed scratch coat on the repair patch",
      },
      {
        src: "/projects/spenta-corner.jpg",
        caption: "Fresh plaster at the wall junction",
      },
      {
        src: "/projects/spenta-steel.jpg",
        caption: "Exposed reinforcement where the cover has broken away",
      },
    ],
    videos: [
      {
        src: "/projects/spenta-curing.mp4",
        poster: "/projects/spenta-building.jpg",
        caption: "Curing of A wing",
      },
    ],
  },
  {
    id: "omkaar-pride",
    title: "Omkaar Pride",
    location: "Ghatkopar, Pant Nagar",
    filter: "ongoing",
    status: "In progress",
    tone: "gold",
    summary:
      "Shuttering, steel, and casting on a residential tower at Pant Nagar, Ghatkopar. The site is live.",
    scope: "Shuttering work, steel work, and casting work.",
    work: [
      {
        title: "Shuttering",
        text: "Formwork is going up for the members being cast.",
      },
      {
        title: "Steel work",
        text: "Reinforcement is fixed and tied before each pour.",
      },
      {
        title: "Casting",
        text: "Concrete is placed once the shutter and steel are ready.",
      },
    ],
    meta: [
      ["Location", "Pant Nagar, Ghatkopar"],
      ["Status", "Work in progress"],
      ["On site", "Shuttering, steel, and casting"],
    ],
    images: [
      {
        src: "/projects/omkaar-render.jpg",
        caption: "Omkaar Pride, Ghatkopar — project view",
      },
      {
        src: "/projects/omkaar-shutter.jpg",
        caption: "Shuttering and steel on site",
      },
      {
        src: "/projects/omkaar-pour.jpg",
        caption: "Concrete moved up the scaffold for casting",
      },
      {
        src: "/projects/omkaar-cast.jpg",
        caption: "Casting into the shutter",
      },
    ],
    videos: [
      {
        src: "/projects/omkaar-video-1.mp4",
        poster: "/projects/omkaar-shutter.jpg",
        caption: "Site video — shuttering, steel, and casting",
      },
      {
        src: "/projects/omkaar-video-2.mp4",
        poster: "/projects/omkaar-pour.jpg",
        caption: "Site video — shuttering, steel, and casting",
      },
      {
        src: "/projects/omkaar-video-3.mp4",
        poster: "/projects/omkaar-cast.jpg",
        caption: "Site video — shuttering, steel, and casting",
      },
    ],
  },
  {
    id: "dreamwood",
    title: "DDSR Dreamwood",
    location: "Nerul, Sector 13",
    filter: "ongoing",
    status: "In progress",
    tone: "gold",
    summary:
      "RCC labour works on a residential tower — shuttering, steel, concrete, blockwork, and plaster — across a large built-up area.",
    scope:
      "RCC labour work: shuttering, steel work, concrete, block work, and plaster.",
    work: [
      {
        title: "Shuttering",
        text: "Slab and column formwork on the tower.",
      },
      {
        title: "Steel",
        text: "Reinforcement fixed ahead of each pour.",
      },
      {
        title: "Concrete",
        text: "Slab casting in progress on site.",
      },
      {
        title: "Block & plaster",
        text: "Blockwork and plaster follow the structure.",
      },
    ],
    meta: [
      ["Area", "Approx. 3 lakh built-up sq. ft."],
      ["On site", "18,500 sq. ft. shuttering and slab casting"],
      ["Handover", "19 December 2027"],
    ],
    images: [
      {
        src: "/projects/dreamwood-render.jpg",
        caption: "DDSR Dreamwood, Nerul — project view",
      },
      {
        src: "/projects/dreamwood-shutter.jpg",
        caption: "Slab shuttering",
      },
      {
        src: "/projects/dreamwood-rebar.jpg",
        caption: "Reinforcement and slab shuttering",
      },
      {
        src: "/projects/dreamwood-column.jpg",
        caption: "Column shuttering",
      },
      {
        src: "/projects/dreamwood-steel.jpg",
        caption: "Column casting — steel fixing",
      },
      {
        src: "/projects/dreamwood-pour.jpg",
        caption: "Concrete pouring",
      },
    ],
  },
  {
    id: "cylen",
    title: "Cylen Building (K Mordani)",
    location: "Khar West",
    filter: "flagship",
    status: "Flagship · Delivered",
    tone: "navy",
    summary:
      "Plaster, painting, marble, and waterproofing for a Khar West building, delivered on schedule.",
    scope: "Plaster, painting, marble, and waterproofing.",
    meta: [
      ["Role", "Finishing and waterproofing"],
      ["Status", "Successfully delivered on schedule"],
    ],
    images: [
      {
        src: "/projects/cylen-elevation.jpg",
        caption: "Building elevation during exterior works",
      },
    ],
  },
  {
    id: "lilac",
    title: "Lilac Repairing Project",
    location: "Panvel",
    filter: "completed",
    status: "Completed",
    tone: "navy",
    summary:
      "Repair and restoration covering RCC strengthening, finishes, waterproofing, plumbing, and trimix flooring.",
    scope:
      "RCC strengthening, plaster, painting, marble and tile, trimix with steel fixing, waterproofing, plumbing, and aesthetic finishing.",
    meta: [
      ["Type", "Repair and restoration"],
      ["Status", "Successfully delivered on schedule"],
    ],
    images: [
      { src: "/projects/lilac-stamping.jpg", caption: "Stamping work" },
      { src: "/projects/lilac-tile.jpg", caption: "Marble and tile work" },
      { src: "/projects/lilac-marble.jpg", caption: "Marble work" },
      { src: "/projects/lilac-plumbing.jpg", caption: "Plumbing work" },
      { src: "/projects/lilac-concrete.jpg", caption: "Concrete finishing" },
      { src: "/projects/lilac-screed.jpg", caption: "Concrete finishing" },
      { src: "/projects/lilac-pour.jpg", caption: "Concrete pouring" },
    ],
  },
  {
    id: "khar-3bhk",
    title: "3BHK Apartment",
    location: "Khar West",
    filter: "completed",
    status: "Completed",
    tone: "navy",
    summary:
      "A full interior: marble flooring and walls, false ceiling, painting, modular kitchen, carpentry, and electrical work.",
    scope:
      "Interior work — marble, false ceiling, painting, modular kitchen, carpentry, and electrical.",
    meta: [["Handover", "1 September 2025"]],
    images: [
      {
        src: "/projects/khar-ceiling.jpg",
        caption: "False ceiling and marble flooring",
      },
      { src: "/projects/khar-living.jpg", caption: "Marble flooring" },
      {
        src: "/projects/khar-marble-walls.jpg",
        caption: "Wall and floor marble",
      },
      { src: "/projects/khar-marble-bath.jpg", caption: "Marble polish" },
      { src: "/projects/khar-kitchen.jpg", caption: "Modular kitchen" },
      {
        src: "/projects/khar-kitchen-2.jpg",
        caption: "Kitchen platform and wall painting",
      },
    ],
  },
  {
    id: "westend",
    title: "3BHK Apartment, 7th Floor",
    location: "Westend",
    filter: "completed",
    status: "Completed",
    tone: "navy",
    summary:
      "From blockwork and waterproofing through marble, ceilings, paint, a modular kitchen, carpentry, and electrical.",
    scope:
      "Block work, plaster, waterproofing, marble, false ceiling, painting, modular kitchen, carpentry, and electrical.",
    meta: [["Handover", "19 December 2025"]],
    images: [
      {
        src: "/projects/westend-layout.jpg",
        caption: "7th floor furniture layout",
      },
      { src: "/projects/westend-block.jpg", caption: "Block work" },
      { src: "/projects/westend-block-2.jpg", caption: "Block work" },
      {
        src: "/projects/westend-waterproof.jpg",
        caption: "Chemical coat waterproofing",
      },
      {
        src: "/projects/westend-sunk.jpg",
        caption: "Sunk and siporex block filling",
      },
      { src: "/projects/westend-screed.jpg", caption: "Floor preparation" },
    ],
  },
];

/**
 * Central Business Configuration
 * ---------------------------------------------------------------------------
 * Edit this file to customize the barbershop's trading name, WhatsApp number,
 * location details, opening hours, social links, and service menu.
 *
 * NOTE: This project uses clearly marked placeholders for business-specific
 * details so no real business information is misrepresented.
 */

export const businessConfig = {
  // Replace with your barbershop's trading name
  brandName: "Atelier Sialkot",
  brandTagline: "Men's Grooming Atelier",
  isPortfolioDemo: true,

  // WhatsApp Booking Configuration
  // Enter digits only with country code, no '+' or spaces (e.g., "923001234567").
  // Leave empty ("") to show the unconfigured setup guide when booking is clicked.
  whatsappNumber: "923086177770",

  // Contact Placeholders
  contact: {
    phoneDisplay: "[Phone Number Placeholder]",
    email: "[bookings@yourdomain.pk]",
  },

  // Location Placeholders (Sialkot, Pakistan)
  address: {
    street: "[Street / Plaza Address Placeholder]",
    area: "[Area / Sector Placeholder — e.g., Cantt / Paris Road]",
    city: "Sialkot",
    region: "Punjab",
    country: "Pakistan",
    postalCode: "[Postal Code Placeholder]",
    landmark: "[Nearby Landmark Placeholder]",
  },

  // Google Maps Embed URL
  // Paste the `src` URL from Google Maps -> Share -> Embed a map.
  // Leave empty ("") to display the built-in location placeholder panel.
  mapsEmbedUrl: "",

  // Opening Hours Placeholders
  openingHours: [
    {
      days: "Tuesday – Saturday",
      hours: "[Opening Hours Placeholder — e.g., 11:00 AM – 9:00 PM]",
    },
    {
      days: "Sunday",
      hours: "[Opening Hours Placeholder — e.g., 12:00 PM – 8:00 PM]",
    },
    {
      days: "Monday",
      hours: "[Closed / By Appointment Placeholder]",
    },
  ],

  // Social Media Placeholders
  social: {
    instagramHandle: "[@yourbarbershop.sialkot]",
    instagramUrl: "", // e.g. "https://instagram.com/yourhandle"
    facebookLabel: "[Facebook Page Placeholder]",
    facebookUrl: "", // e.g. "https://facebook.com/yourpage"
  },

  // Service Categories & Menu
  // All prices and durations are editable placeholders.
  serviceCategories: ["HAIRCUTS", "BEARD", "GROOMING"],

  services: [
    // HAIRCUTS
    {
      id: "classic-haircut",
      category: "HAIRCUTS",
      name: "Classic Haircut",
      shortDescription:
        "Tailored scissor-and-clipper cut shaped to head structure, natural growth pattern, and personal styling preference.",
      price: "PKR [Price]",
      duration: "[Duration — e.g. 45 min]",
      featuredOnHome: true,
    },
    {
      id: "skin-fade",
      category: "HAIRCUTS",
      name: "Skin Fade",
      shortDescription:
        "Seamless zero-to-length graduation with clean temple blending and sharp perimeter detailing.",
      price: "PKR [Price]",
      duration: "[Duration — e.g. 45 min]",
      featuredOnHome: true,
    },
    {
      id: "scissor-cut",
      category: "HAIRCUTS",
      name: "Scissor Cut",
      shortDescription:
        "Full shear-crafted silhouette designed for medium to longer hair requiring natural movement and texture.",
      price: "PKR [Price]",
      duration: "[Duration — e.g. 50 min]",
      featuredOnHome: false,
    },
    {
      id: "hair-styling",
      category: "HAIRCUTS",
      name: "Hair Styling",
      shortDescription:
        "Blow-dry shaping and matte or natural-finish product application suited for daily wear or formal occasions.",
      price: "PKR [Price]",
      duration: "[Duration — e.g. 25 min]",
      featuredOnHome: true,
    },

    // BEARD
    {
      id: "beard-trim",
      category: "BEARD",
      name: "Beard Trim",
      shortDescription:
        "Even length calibration, neckline tidying, and moustache balancing to keep daily growth disciplined.",
      price: "PKR [Price]",
      duration: "[Duration — e.g. 25 min]",
      featuredOnHome: false,
    },
    {
      id: "beard-shaping",
      category: "BEARD",
      name: "Beard Shaping",
      shortDescription:
        "Structured cheek and jawline contouring crafted to complement facial proportions with crisp razor edges.",
      price: "PKR [Price]",
      duration: "[Duration — e.g. 30 min]",
      featuredOnHome: false,
    },
    {
      id: "beard-styling",
      category: "BEARD",
      name: "Beard Styling",
      shortDescription:
        "Full sculpting session combining clipper graduation, straight-razor detailing, warm towel prep, and conditioning balm.",
      price: "PKR [Price]",
      duration: "[Duration — e.g. 35 min]",
      featuredOnHome: true,
    },

    // GROOMING
    {
      id: "hair-wash",
      category: "GROOMING",
      name: "Hair Wash",
      shortDescription:
        "Cleansing scalp wash with warm water rinse, gentle massage, and conditioning finish.",
      price: "PKR [Price]",
      duration: "[Duration — e.g. 15 min]",
      featuredOnHome: true,
    },
    {
      id: "facial",
      category: "GROOMING",
      name: "Facial",
      shortDescription:
        "Targeted cleansing and hydrating treatment formulated to calm skin after shaving and restore balance.",
      price: "PKR [Price]",
      duration: "[Duration — e.g. 40 min]",
      featuredOnHome: false,
    },
    {
      id: "complete-grooming-package",
      category: "GROOMING",
      name: "Complete Grooming Package",
      shortDescription:
        "Combined haircut, tailored beard styling, cleansing hair wash, and restorative finishing session.",
      price: "PKR [Price]",
      duration: "[Duration — e.g. 90 min]",
      featuredOnHome: true,
    },
  ],

  // About Page Editable Content
  about: {
    customStoryPlaceholder:
      "[Editable Studio Story Placeholder: Replace this paragraph in src/config/business.js with your barbershop's real founding story, lead barber background, and Sialkot neighborhood connection once finalized.]",
  },
};

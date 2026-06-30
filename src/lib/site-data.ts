import heroLiving from "@/assets/hero-living.jpg";
import pKitchen from "@/assets/p-kitchen.jpg";
import pBedroom from "@/assets/p-bedroom.jpg";
import pOffice from "@/assets/p-office.jpg";
import pBath from "@/assets/p-bath.jpg";
import pRestaurant from "@/assets/p-restaurant.jpg";
import pRetail from "@/assets/p-retail.jpg";
import pHotel from "@/assets/p-hotel.jpg";
import materials from "@/assets/materials.jpg";
import studio from "@/assets/studio.jpg";

export const IMG = {
  heroLiving, pKitchen, pBedroom, pOffice, pBath,
  pRestaurant, pRetail, pHotel, materials, studio,
};

export const PROJECTS = [
  { slug: "savanna-residence", title: "Savanna Residence", category: "Residential", year: "2025", location: "Polokwane", image: pKitchen, description: "A warm minimalist family home centered on travertine, oak and brushed brass." },
  { slug: "magnolia-suite", title: "Magnolia Master Suite", category: "Residential", year: "2025", location: "Pretoria", image: pBedroom, description: "A tranquil primary suite layered in linen, plaster and soft morning light." },
  { slug: "northbrook-offices", title: "Northbrook Offices", category: "Commercial", year: "2024", location: "Johannesburg", image: pOffice, description: "Walnut-panelled executive offices balancing privacy with daylight." },
  { slug: "stone-bath", title: "Stone Bath House", category: "Residential", year: "2024", location: "Polokwane", image: pBath, description: "A sculpted travertine bathing pavilion lit by a single skylight." },
  { slug: "salt-restaurant", title: "Salt & Ember", category: "Hospitality", year: "2024", location: "Cape Town", image: pRestaurant, description: "An intimate fine-dining room wrapped in ochre and sculptural light." },
  { slug: "ode-boutique", title: "Ode Boutique", category: "Retail", year: "2024", location: "Sandton", image: pRetail, description: "A serene retail interior of marble plinths and brushed brass." },
  { slug: "grand-lobby", title: "Grand Lobby", category: "Hospitality", year: "2023", location: "Durban", image: pHotel, description: "A double-height hotel lobby anchored by a sculptural chandelier." },
] as const;

export const SERVICES = [
  { slug: "residential", title: "Residential Interior Design", short: "Homes designed around how you actually live.", body: "From a single room to a full home, we craft residential interiors with restraint, warmth and architectural clarity." },
  { slug: "commercial", title: "Commercial Interior Design", short: "Workspaces that elevate brand and people.", body: "Headquarters, boutiques and offices designed to be timeless, productive and unmistakably yours." },
  { slug: "hospitality", title: "Hospitality & Restaurants", short: "Spaces guests will return to.", body: "Restaurants, hotels and lounges with strong narrative, considered materiality and operational fluency." },
  { slug: "kitchen", title: "Kitchen Design", short: "The heart of the home, distilled.", body: "Bespoke joinery, stone, lighting and layout, built for daily use and quiet beauty." },
  { slug: "bedroom", title: "Bedroom Suites", short: "Sanctuaries of light and texture.", body: "Calm primary suites with layered fabrics, integrated wardrobes and bespoke headboards." },
  { slug: "bathroom", title: "Bathroom Design", short: "Spa-quality bathrooms at home.", body: "Stone, water and warm light composed into a daily ritual." },
  { slug: "office", title: "Office Design", short: "Headquarters with intent.", body: "Executive suites, open studios and meeting environments built for focus and culture." },
  { slug: "retail", title: "Retail Interior", short: "Stores that move people.", body: "Boutiques and showrooms designed to elevate product and brand story." },
  { slug: "3d", title: "3D Visualization", short: "See the space before it is built.", body: "Photoreal renders and walkthroughs so every decision is made with confidence." },
  { slug: "furniture", title: "Furniture & FF&E", short: "Curated and custom-made.", body: "Sourcing, custom fabrication and procurement of furniture, lighting and accessories." },
  { slug: "planning", title: "Space Planning", short: "Architecture for everyday life.", body: "Layouts that resolve circulation, light, storage and proportion." },
  { slug: "lighting", title: "Lighting Design", short: "Light as a material.", body: "Layered architectural and decorative lighting schemes engineered with our consultants." },
  { slug: "renovation", title: "Renovation", short: "Re-imagining what you already have.", body: "Full-scope renovation from demolition to styling, managed end-to-end." },
  { slug: "management", title: "Project Management", short: "One studio, full accountability.", body: "We coordinate trades, suppliers and timelines so the build runs cleanly." },
  { slug: "custom", title: "Custom Interior Solutions", short: "Bespoke from first sketch.", body: "Heritage homes, complex briefs, unusual sites — designed from scratch." },
  { slug: "visualisation-only", title: "Concept & Mood", short: "Direction without a full build.", body: "For clients who want a curated visual direction, FF&E list and palette." },
] as const;

export const TESTIMONIALS = [
  { quote: "45 Angels gave us a home that feels both grand and deeply personal. Every detail was considered.", name: "Lerato M.", role: "Private Residence, Polokwane" },
  { quote: "The studio managed our restaurant fit-out end-to-end. We opened on time and the room speaks for itself.", name: "Daniel K.", role: "Salt & Ember Restaurant" },
  { quote: "Clear thinking, beautiful materials and absolute professionalism. We will use them again.", name: "Naledi P.", role: "Northbrook Offices" },
  { quote: "They listened first and designed second. The result is the calmest home we have ever lived in.", name: "Andile & Sipho", role: "Magnolia Suite" },
];

export const FAQ = [
  { q: "Where are you based and do you travel?", a: "Our studio is in Polokwane Central. We work on projects across South Africa, with regular travel to Johannesburg, Pretoria and Cape Town." },
  { q: "What does a typical project cost?", a: "Every brief is unique. Residential design fees typically start from R 75,000 for a single room concept; full-home and commercial projects are quoted after a discovery call." },
  { q: "How long does a project take?", a: "A room refresh runs 8–12 weeks. A full home or commercial fit-out is usually 6–12 months from concept to handover." },
  { q: "Do you handle the build?", a: "Yes. We coordinate trades, manufacturers and suppliers and run the project on site, or we partner with your contractor." },
  { q: "Can you work with an existing architect?", a: "Often. We are happy to collaborate with your architect, principal contractor or developer." },
  { q: "Do you offer 3D renders?", a: "Yes — photoreal 3D renders are part of every full-scope project so you can see the space before it is built." },
];

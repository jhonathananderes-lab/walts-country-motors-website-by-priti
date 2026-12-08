import type { NavItem } from "@/types";

export const serviceNav: NavItem[] = [
  { label: "General Auto Repair", href: "/services/general-auto-repair" },
  { label: "Engine Repair & Rebuilding", href: "/services/engine-repair-rebuilding" },
  { label: "Engine Performance Upgrades", href: "/services/engine-performance-upgrades" },
  { label: "Collision Repair & Paint Matching", href: "/services/collision-repair-paint-matching" },
  { label: "Suspension & Steering Repair", href: "/services/suspension-steering-repair" },
  { label: "Brake Repair & Replacement", href: "/services/brake-repair-replacement" },
  { label: "Radiator & Cooling System Repair", href: "/services/radiator-cooling-system-repair" },
  { label: "Oil Changes & Preventative Maintenance", href: "/services/oil-changes-preventative-maintenance" },
  { label: "Exhaust System Repair", href: "/services/exhaust-system-repair" },
  { label: "Vehicle Diagnostics", href: "/services/vehicle-diagnostics" },
  { label: "Insurance Collision Claims Assistance", href: "/services/insurance-collision-claims-assistance" },
  { label: "Used Car Buying & Selling", href: "/services/used-car-buying-selling" },
  { label: "Free Bodywork Estimates", href: "/services/free-bodywork-estimates" },
];

export const primaryNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Areas We Serve", href: "/areas-we-serve" },
  { label: "Contact", href: "/contact" },
  { label: "Book Now", href: "/booking" },
];

export const secondaryNav: NavItem[] = [{ label: "Used Cars", href: "/used-cars-for-sale" }];

export const allRoutes = [
  "/",
  "/services",
  "/services/general-auto-repair",
  "/services/engine-repair-rebuilding",
  "/services/engine-performance-upgrades",
  "/services/collision-repair-paint-matching",
  "/services/suspension-steering-repair",
  "/services/brake-repair-replacement",
  "/services/radiator-cooling-system-repair",
  "/services/oil-changes-preventative-maintenance",
  "/services/exhaust-system-repair",
  "/services/vehicle-diagnostics",
  "/services/insurance-collision-claims-assistance",
  "/services/used-car-buying-selling",
  "/services/free-bodywork-estimates",
  "/about",
  "/gallery",
  "/areas-we-serve",
  "/contact",
  "/booking",
  "/used-cars-for-sale",
] as const;

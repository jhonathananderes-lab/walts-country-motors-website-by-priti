import type { Service } from "@/types";

export const services: Service[] = [
  {
    slug: "general-auto-repair",
    name: "General Auto Repair",
    summary: "Complete mechanical repair, electrical troubleshooting and routine maintenance for most makes and models.",
    image: "/images/walts/mechanic-suv.jpg",
    alt: "Technician inspecting a white SUV with the hood open in a repair bay",
    featured: true,
  },
  {
    slug: "engine-repair-rebuilding",
    name: "Engine Repair & Rebuilding",
    summary: "Compression testing, gasket and timing work, complete rebuilds and engine swaps for restored reliability.",
    image: "/images/walts/suv-hood-open.jpg",
    alt: "SUV with the hood open beside a vehicle on a lift in an auto repair garage",
    featured: true,
  },
  {
    slug: "engine-performance-upgrades",
    name: "Engine Performance Upgrades",
    summary: "Intake, exhaust and engine management modifications that improve airflow, response and power delivery.",
    image: "/images/walts/classic-cars-lifts.jpg",
    alt: "Classic cars on lifts in a working automotive garage",
  },
  {
    slug: "collision-repair-paint-matching",
    name: "Collision Repair & Paint Matching",
    summary: "Dent removal, panel replacement, structural straightening and factory-code paint matching after an accident.",
    image: "/images/walts/collision-damage.jpg",
    alt: "Vehicle with collision damage before restoration",
    featured: true,
  },
  {
    slug: "suspension-steering-repair",
    name: "Suspension & Steering Repair",
    summary: "Shocks, struts, control arms, ball joints, tie rods and alignments that restore safe, predictable handling.",
    image: "/images/walts/garage-suvs.jpg",
    alt: "Vehicles elevated on lifts in an auto repair garage",
    featured: true,
  },
  {
    slug: "brake-repair-replacement",
    name: "Brake Repair & Replacement",
    summary: "Pad and rotor service, caliper rebuilds, fluid exchanges and ABS diagnostics for confident stopping power.",
    image: "/images/walts/brakes.jpg",
    alt: "Close-up of a brake rotor and hub assembly",
  },
  {
    slug: "radiator-cooling-system-repair",
    name: "Radiator & Cooling System Repair",
    summary: "Pressure testing, radiator and water pump replacement, thermostat service and coolant flushes.",
    image: "/images/walts/cooling.jpg",
    alt: "Vehicle climate controls and temperature dials",
  },
  {
    slug: "oil-changes-preventative-maintenance",
    name: "Oil Changes & Preventative Maintenance",
    summary: "Conventional and synthetic oil changes, fluid checks, filter replacement and multi-point inspections.",
    image: "/images/walts/oil-change.jpg",
    alt: "Fresh motor oil being poured into an engine bay",
  },
  {
    slug: "exhaust-system-repair",
    name: "Exhaust System Repair",
    summary: "Muffler and catalytic converter replacement, exhaust leak repair and custom exhaust fabrication.",
    image: "/images/walts/exhaust.jpg",
    alt: "Rear view of a sports car with twin exhaust outlets",
  },
  {
    slug: "vehicle-diagnostics",
    name: "Vehicle Diagnostics",
    summary: "Scan-tool fault codes, freeze-frame data and component testing that identify the root cause of warning lights.",
    image: "/images/walts/repair-bay.jpg",
    alt: "Auto repair garage with a vehicle and workshop equipment",
  },
  {
    slug: "insurance-collision-claims-assistance",
    name: "Insurance Collision Claims Assistance",
    summary: "Damage documentation, insurance estimates, adjuster communication and supplemental claims after an accident.",
    image: "/images/walts/blue-car-lot.jpg",
    alt: "Vehicle parked outside the shop in Colchester",
  },
  {
    slug: "used-car-buying-selling",
    name: "Used Car Buying & Selling",
    summary: "Inspected used vehicles, trade-in evaluations, pre-purchase inspections and help buying or selling a car.",
    image: "/images/walts/garage-red-car.jpg",
    alt: "Red sports car on a lift in a bright repair garage",
  },
  {
    slug: "free-bodywork-estimates",
    name: "Free Bodywork Estimates",
    summary: "Written estimates for collision damage, dents, panel replacement, paint matching and frame repairs.",
    image: "/images/walts/silver-classic-garage.jpg",
    alt: "Silver classic car with the hood open in a workshop",
  },
];

export type ServiceDetail = {
  intro: string;
  heading: string;
  body: string;
  points: string[];
};

export const serviceDetails: Record<string, ServiceDetail> = {
  "general-auto-repair": {
    intro:
      "When a dashboard warning appears or the vehicle behaves inconsistently, we diagnose the cause before recommending repairs.",
    heading: "Diagnose first. Repair what actually failed.",
    body:
      "General auto repair covers stored fault codes, sensor data, electrical troubleshooting, starting issues and scheduled maintenance. Diagnostic equipment and visual inspection work together to pinpoint the problem, and every repair is explained before work begins.",
    points: [
      "Check engine light and electrical system diagnosis",
      "Oil changes, fluid services and filter replacement",
      "Battery, alternator and wiring harness testing",
      "Belts, hoses and routine multi-point inspections",
    ],
  },
  "engine-repair-rebuilding": {
    intro:
      "From a failed gasket to a complete rebuild, engine work is measured, machined and reassembled to factory specifications.",
    heading: "Internal wear restored to specification.",
    body:
      "Compression and leak-down testing identify whether the problem comes from rings, valve seals, timing components or a head gasket. Rebuilds include disassembly to the bare block, measuring wear surfaces, machine work and replacement of pistons, rings, bearings, seals and gaskets.",
    points: [
      "Compression and leak-down testing",
      "Timing belt and head gasket replacement",
      "Complete engine rebuilds and engine swaps",
      "Cylinder head resurfacing and valve work",
    ],
  },
  "engine-performance-upgrades": {
    intro:
      "Performance modifications are planned around the engine, transmission and intended use of the vehicle.",
    heading: "More airflow. Sharper response.",
    body:
      "Common upgrades include cold air intakes, performance exhaust systems and engine management tuning to adjust fuel delivery and ignition timing. More involved builds can add camshafts, higher-flow cylinder heads or forced induction, with clear discussion of how each change affects the vehicle.",
    points: [
      "Intake and exhaust flow improvements",
      "Engine management tuning",
      "Camshaft and cylinder head upgrades",
      "Forced induction planning and installation",
    ],
  },
  "collision-repair-paint-matching": {
    intro:
      "Accident damage is assessed from the structure outward so the vehicle is safe, straight and finished correctly.",
    heading: "Structure, panels and finish restored.",
    body:
      "Repair begins with measuring the unibody or frame against manufacturer specifications. Panels are straightened or replaced, structural sections are pulled back into alignment, and primer, base coat and clear coat are matched to the factory paint code and blended into adjacent panels.",
    points: [
      "Frame and unibody measuring and straightening",
      "Dent removal and body panel replacement",
      "Factory paint-code matching and blending",
      "Post-repair inspection and alignment verification",
    ],
  },
  "suspension-steering-repair": {
    intro:
      "Clunks, wandering steering and uneven tire wear usually point to worn suspension or steering components.",
    heading: "Handling restored. Tires protected.",
    body:
      "We inspect ball joints, tie rods, control arms, struts, shocks and wheel bearings, then replace components in pairs where appropriate. Alignment adjustments set camber, caster and toe back to manufacturer specification after the mechanical work is complete.",
    points: [
      "Shocks, struts, control arms and ball joints",
      "Tie rods, sway bar links and wheel bearings",
      "Wheel alignment after suspension repairs",
      "Uneven tire wear and pulling diagnosis",
    ],
  },
  "brake-repair-replacement": {
    intro:
      "Brake service starts with measurements, not assumptions about which parts are worn.",
    heading: "Confident stopping, quietly restored.",
    body:
      "Pad thickness, rotor runout, caliper operation and brake fluid condition are checked on every brake inspection. Pads below service limits, warped or thin rotors, seized calipers and ABS faults are addressed with clear options before any work begins.",
    points: [
      "Brake pad and rotor replacement",
      "Caliper rebuild and brake hose inspection",
      "Brake fluid exchange and moisture testing",
      "ABS wheel speed sensor and module diagnosis",
    ],
  },
  "radiator-cooling-system-repair": {
    intro:
      "Overheating is a symptom. Pressure testing and temperature readings show where the cooling system is failing.",
    heading: "Heat moved away before damage occurs.",
    body:
      "Cooling system service covers radiators, water pumps, thermostats, cooling fans, hoses and coolant flushes. Pressure testing locates leaks while infrared readings reveal restricted flow through the radiator core.",
    points: [
      "Radiator replacement and leak testing",
      "Water pump, thermostat and cooling fan service",
      "Coolant flush and concentration check",
      "Overheating diagnosis and heater performance",
    ],
  },
  "oil-changes-preventative-maintenance": {
    intro:
      "Oil and fluid service follows the maintenance schedule in your owner's manual and the way the vehicle is actually driven.",
    heading: "Clean oil. Fewer surprises.",
    body:
      "We drain used oil, replace the filter, refill with the specified viscosity grade and check transmission fluid, coolant, brake fluid and power steering fluid. A multi-point inspection looks for worn belts, leaking hoses and pads approaching minimum thickness.",
    points: [
      "Conventional and synthetic oil changes",
      "Filter and fluid level checks",
      "Multi-point vehicle inspection",
      "Maintenance scheduling and service records",
    ],
  },
  "exhaust-system-repair": {
    intro:
      "Exhaust leaks, loud operation and emissions codes are traced to the failing section before replacement or fabrication.",
    heading: "Quiet, efficient exhaust flow restored.",
    body:
      "Rusted mufflers, cracked manifold gaskets and failing catalytic converters are replaced with direct-fit or custom-fabricated components. Custom exhaust work routes pipe to clear suspension and fuel tank components while maintaining proper flow.",
    points: [
      "Muffler, resonator and pipe replacement",
      "Catalytic converter diagnosis and installation",
      "Exhaust leak repair and emissions code tracing",
      "Custom exhaust fabrication",
    ],
  },
  "vehicle-diagnostics": {
    intro:
      "A fault code identifies an area, not a part. Testing confirms what actually failed before money is spent.",
    heading: "Root cause, not guesswork.",
    body:
      "Diagnostic service reads stored codes and freeze-frame data, then tests the referenced sensors, circuits and mechanical systems. This separates a failed component from corrosion, wiring problems or an adjustment outside normal parameters.",
    points: [
      "Check engine light and manufacturer-specific codes",
      "Freeze-frame sensor data review",
      "Electrical and wiring harness testing",
      "Verification after repairs",
    ],
  },
  "insurance-collision-claims-assistance": {
    intro:
      "Collision claims involve paperwork as much as repairs. We document damage and speak directly with adjusters.",
    heading: "Documented, submitted, coordinated.",
    body:
      "The shop photographs impact areas, writes estimates in insurance industry format and communicates with the insurer throughout the repair. Supplemental estimates cover hidden damage found during disassembly, so the approval matches the actual repair scope.",
    points: [
      "Insurance claim estimates and photo documentation",
      "Direct adjuster communication",
      "Supplemental claims for hidden damage",
      "Final repair documentation for your records",
    ],
  },
  "used-car-buying-selling": {
    intro:
      "Used vehicles are evaluated mechanically before they are offered, and pre-purchase inspections are available for any car you are considering.",
    heading: "Know the condition before you buy.",
    body:
      "Inspections cover compression, fluids, brakes, suspension, tires, diagnostic codes, undercarriage rust and signs of accident repair. Written findings include severity and estimated repair costs so buyers can negotiate or walk away with confidence.",
    points: [
      "Quality-inspected used vehicle sales",
      "Pre-purchase inspections and written reports",
      "Trade-in and vehicle purchasing assistance",
      "Disclosure of known issues before sale",
    ],
  },
  "free-bodywork-estimates": {
    intro:
      "Written bodywork estimates are free, whether you are paying out of pocket or filing an insurance claim.",
    heading: "Know the scope before the work starts.",
    body:
      "Estimates detail parts, labor hours, paint and materials, frame time where needed, and any additional procedures discovered during disassembly. Each line item is broken out clearly for your review and, when applicable, for insurance adjuster review.",
    points: [
      "Collision and dent repair estimates",
      "Panel replacement and paint matching costs",
      "Frame and structural repair line items",
      "Insurance-ready written documentation",
    ],
  },
};

export const homepageServices = services;

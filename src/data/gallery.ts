import type { GalleryImage } from "@/types";

const g = (file: string, alt: string, width = 1440, height = 1080): GalleryImage => ({
  src: file,
  alt,
  width,
  height,
});

/** Photographs published on the Walt's Country Motors website. */
export const shopGallery: GalleryImage[] = [
  g("/images/walts/mechanic-suv.jpg", "Technician inspecting a white SUV with the hood open"),
  g("/images/walts/garage-red-car.jpg", "Red sports car on a lift in a repair garage"),
  g("/images/walts/suv-hood-open.jpg", "SUV with the hood open in a garage"),
  g("/images/walts/silver-classic-garage.jpg", "Silver classic car with its hood open in the workshop"),
  g("/images/walts/classic-cars-lifts.jpg", "Classic cars elevated on lifts in the workshop"),
  g("/images/walts/jeep-lift.jpg", "Jeep elevated on a lift in the garage"),
  g("/images/walts/garage-suvs.jpg", "SUVs in an auto repair garage"),
  g("/images/walts/repair-bay.jpg", "Vehicle in a repair bay with tools nearby"),
  g("/images/walts/brakes.jpg", "Brake rotor and hub assembly during service"),
  g("/images/walts/oil-change.jpg", "Fresh oil being poured into an engine bay"),
];

export const businessImages = {
  hero: g("/images/walts/mechanic-suv.jpg", "Technician inspecting a white SUV with the hood open"),
  repair: g("/images/walts/suv-hood-open.jpg", "SUV with the hood open beside a vehicle on a lift"),
  collision: g("/images/walts/collision-damage.jpg", "Vehicle with collision damage before repair"),
  engine: g("/images/walts/classic-cars-lifts.jpg", "Classic cars on lifts in the workshop"),
  maintenance: g("/images/walts/oil-change.jpg", "Fresh oil being poured into an engine bay"),
  usedCars: g("/images/walts/blue-car-lot.jpg", "Vehicle parked outside the shop in Colchester"),
} as const;

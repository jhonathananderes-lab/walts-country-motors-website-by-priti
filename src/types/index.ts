export type NavItem = {
  label: string;
  href: string;
};

export type Service = {
  slug: string;
  name: string;
  /** Short editorial line. Describes the work, never promises outcomes. */
  summary: string;
  image: string;
  alt: string;
  featured?: boolean;
};

export type Testimonial = {
  author: string;
  date?: string;
  isoDate?: string;
  quote: string;
  highlight: string;
};

export type GalleryImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ContactInput = {
  name: string;
  email: string;
  phone: string;
  topic: string;
  vehicle: string;
  message: string;
};

export type FieldErrors = Partial<Record<keyof ContactInput, string>>;

export const business = {
  name: "Walt's Country Motors",
  wordmark: "WALT'S",
  logoAlt:
    "Walt’s Country Motors logo with a black-and-gold classic sports car and the text “QUALITY, SPEED, PASSION”",
  founded: 1960,
  tagline: "Quality. Speed. Passion.",
  shortDescription:
    "Full-service auto repair, collision restoration and used car sales in Colchester, Connecticut.",
  siteUrl: "https://www.waltscountrymotors.com/",
  phone: {
    display: "(860) 537-1178",
    href: "tel:+18605371178",
    e164: "+18605371178",
  },
  email: {
    display: "sales@waltscountrymotors.com",
    href: "mailto:sales@waltscountrymotors.com",
  },
  address: {
    street: "429 New London Rd",
    city: "Colchester",
    region: "CT",
    postalCode: "06415",
    country: "US",
  },
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=429+New+London+Rd%2C+Colchester%2C+CT+06415",
  mapEmbedUrl:
    "https://www.google.com/maps?q=429%20New%20London%20Rd%2C%20Colchester%2C%20CT%2006415&t=m&z=15&output=embed",
  hours: [
    {
      label: "Monday – Friday",
      short: "Mon–Fri",
      value: "9 AM – 5 PM",
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "17:00",
    },
    {
      label: "Saturday – Sunday",
      short: "Sat–Sun",
      value: "Closed",
      days: ["Saturday", "Sunday"],
      opens: null,
      closes: null,
    },
  ],
  social: [
    { label: "Facebook", href: "https://facebook.com/people/Walts-Country-Motors/61587305855181/" },
    { label: "Yelp", href: "https://yelp.com/biz/walts-country-motors-colchester-2" },
    { label: "Google", href: "https://www.google.com/maps/place/Walt's+Country+Motors+Inc/@41.5362435,-72.3002401,821m/data=!3m2!1e3!4b1!4m6!3m5!1s0x89e66a469e6b5b67:0x3d6a12d044c25b4f!8m2!3d41.5362435!4d-72.3002401!16s%2Fg%2F1w4f93sv" },
    { label: "Nextdoor", href: "https://nextdoor.com/pages/walts-country-motors-colchester-ct/" },
  ],
  principles: "Diagnose first. Explain clearly. Repair properly.",
} as const;

export const fullAddress = `${business.address.street}, ${business.address.city}, ${business.address.region} ${business.address.postalCode}`;

export const yearsInBusiness = () => new Date().getFullYear() - business.founded;

export const serviceAreas = [
  "Colchester, CT",
  "Hebron, CT",
  "Marlborough, CT",
  "Salem, CT",
  "East Hampton, CT",
  "East Haddam, CT",
] as const;

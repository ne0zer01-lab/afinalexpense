export interface SiteLicense {
  state: string;
  licenseNumber: string;
  isSample: boolean;
}

export interface ExistingClientLink {
  title: string;
  description: string;
  href: string;
  carrierNote: string;
  isSample: boolean;
}

export interface SiteConfig {
  agencyName: string;
  tagline: string;
  city: string;
  state: string;
  stateAbbr: string;
  phone: string;
  phoneHref: string;
  email: string;
  address: {
    line1: string;
    line2: string;
    city: string;
    state: string;
    zip: string;
    landmarkDirections: string;
    directionsUrl: string;
  };
  hours: {
    regular: string;
    extended: string;
  };
  languages: string[];
  yearFounded: number;
  carriersCount: number;
  licensedStates: string[];
  licenses: SiteLicense[];
  bookingUrl: string;
  socialLinks: {
    linkedin: string;
    facebook: string;
  };
  existingClientLinks: ExistingClientLink[];
  disclosures: {
    cannotBind: string;
    notACarrier: string;
    carrierNeutral: string;
  };
  isSample: boolean;
}

export interface AdvisorConfig {
  name: string;
  title: string;
  credentials: string;
  yearsExperience: number;
  photo: string;
  photoAlt: string;
  personalLine: string;
  shortBio: string;
  fullStory: string[];
  philosophy: { title: string; description: string }[];
  communityInvolvement: string[];
  languages: string[];
  licensedStates: string[];
  videoPlaceholder: {
    title: string;
    caption: string;
  };
  isSample: boolean;
}

export interface ProductInfo {
  slug: string;
  name: string;
  shortName: string;
  icon: string;
  oneLiner: string;
  plainDefinition: string;
  whoItsFor: string[];
  pros: string[];
  cons: string[];
  illustrativeCost: {
    label: string;
    examples: { profile: string; range: string }[];
  };
  faqs: { q: string; a: string }[];
  relatedArticleSlugs: string[];
}

export interface ReviewItem {
  id: string;
  firstName: string;
  lastInitial: string;
  date: string;
  rating: number;
  text: string;
  source: string;
  product: string;
  isSample: boolean;
}

export interface AgentReview {
  firstName: string;
  lastInitial: string;
  date: string;
  rating: number;
  text: string;
}

export interface AgentProfile {
  slug: string;
  firstName: string;
  lastName: string;
  credentials: string;
  photo: string;
  bio: string;
  city: string;
  citySlug: string;
  state: string;
  stateAbbr: string;
  stateSlug: string;
  zip: string;
  address: string;
  phone: string;
  phoneHref: string;
  hours: string;
  languages: string[];
  licensedStates: string[];
  products: string[];
  reviews: AgentReview[];
  isSample: boolean;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface ArticleMeta {
  title: string;
  slug: string;
  description: string;
  topic: string;
  reviewedOn: string;
  readingTime: string;
  status: string;
  keyTakeaway: string;
}

export interface ArticleFull extends ArticleMeta {
  content: string;
  html: string;
  headings: { id: string; text: string; level: number }[];
}

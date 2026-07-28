export type GalleryImage = {
  src: string;
  alt: string;
  caption?: string;
};

export type ProductType = {
  name: string;
  description: string;
  bestFor?: string;
  traffic?: string;
  features?: string[];
  image?: string;
};

export type Faq = {
  question: string;
  answer: string;
};

export type Step = {
  title: string;
  description: string;
};

export type Testimonial = {
  quote: string;
  author: string;
  role?: string;
};

export type Product = {
  slug: string;
  /** Nav / card label */
  name: string;
  /** One-line summary used on cards and the products index */
  summary: string;
  hero: {
    headline: string;
    subheadline: string;
    image: string;
    imageAlt: string;
  };
  overview: {
    title: string;
    body: string;
    highlights?: string[];
  };
  typesTitle: string;
  types: ProductType[];
  applicationsTitle: string;
  applications: string[];
  placements?: string[];
  benefitsTitle: string;
  benefits: string[];
  processTitle?: string;
  process?: Step[];
  customisation?: { label: string; value: string }[];
  gallery: GalleryImage[];
  testimonials: Testimonial[];
  faqs: Faq[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  cardImage: string;
};

export type ServiceLine = {
  slug: string;
  title: string;
  summary: string;
  items: string[];
  image: string;
};

export type Project = {
  slug: string;
  title: string;
  location: string;
  category: string;
  year?: string;
  summary: string;
  outcome: string;
  images: GalleryImage[];
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingTime: string;
  category: string;
  image: string;
  imageAlt: string;
  /** Simple block content — avoids an MDX toolchain for seven seed articles. */
  body: ({ h2: string } | { p: string } | { ul: string[] })[];
  relatedProduct?: string;
};

type LocalReason = { title: string; description: string };

export interface AreaConfig {
  /** Approved 1920×1080 background photograph. */
  heroImageUrl?: string;
  /** Separate local-introduction photograph, never the business map. */
  introImageUrl?: string;
  introImageAlt?: string;
  slug: string;
  city: string;
  state: string;
  heroTitle: string;
  heroDescription: string;
  introParagraphs: [string, string];
  introImagePlaceholderLabel: string;
  whyChooseCards: [LocalReason, LocalReason, LocalReason, LocalReason];
  reviewsHeading: string;
  reviewsDescription: string;
  faqs: { question: string; answer: string }[];
  seoTitle: string;
  seoDescription: string;
}

export const areasConfig: AreaConfig[] = [
  {
    slug: "your-city",
    city: "Your City",
    state: "ST",
    heroTitle: "Professional Services in Your City, ST",
    heroDescription:
      "Providing top-quality solutions for homes and businesses throughout Your City.",
    introParagraphs: [
      "We proudly serve Your City and the surrounding neighborhoods with reliable, expert service.",
      "Our team is dedicated to providing top-notch solutions that enhance the beauty and functionality of properties in the Your City area.",
    ],
    introImagePlaceholderLabel: "Your City Map / Local Image Placeholder",
    whyChooseCards: [
      {
        title: "Local Expertise",
        description: "We understand the unique needs of properties in Your City.",
      },
      {
        title: "Reliable Service",
        description: "Our team shows up on time and completes work to the highest standards.",
      },
      {
        title: "Experienced Professionals",
        description: "Trained crews handle every project with precision and care.",
      },
      {
        title: "Clear Communication",
        description: "We keep you informed from quote to completion.",
      },
    ],
    reviewsHeading: "What Your City Customers Are Saying",
    reviewsDescription: "Read reviews from homeowners and businesses in Your City.",
    faqs: [
      {
        question: "Do you serve all of Your City?",
        answer: "Yes, we serve the entire Your City metropolitan area.",
      },
    ],
    seoTitle: "Services in Your City, ST | Your Business Name",
    seoDescription:
      "Top-rated services for residential and commercial properties in Your City, ST.",
  },
  {
    slug: "nearby-city-one",
    city: "Nearby City One",
    state: "ST",
    heroTitle: "Expert Services in Nearby City One",
    heroDescription: "Trusted by homeowners and businesses in Nearby City One.",
    introParagraphs: [
      "Our teams are frequently working in Nearby City One to deliver exceptional results.",
      "We are committed to helping property owners in Nearby City One maintain and improve their spaces.",
    ],
    introImagePlaceholderLabel: "Nearby City One Map / Local Image Placeholder",
    whyChooseCards: [
      {
        title: "Local Expertise",
        description: "We understand the unique needs of properties in Nearby City One.",
      },
      {
        title: "Reliable Service",
        description: "Our team shows up on time and completes work to the highest standards.",
      },
      {
        title: "Experienced Professionals",
        description: "Trained crews handle every project with precision and care.",
      },
      {
        title: "Clear Communication",
        description: "We keep you informed from quote to completion.",
      },
    ],
    reviewsHeading: "What Nearby City One Customers Are Saying",
    reviewsDescription: "Read reviews from homeowners and businesses in Nearby City One.",
    faqs: [
      {
        question: "Are you licensed in Nearby City One?",
        answer: "Yes, we are fully licensed and insured to work in Nearby City One.",
      },
    ],
    seoTitle: "Services in Nearby City One | Your Business Name",
    seoDescription: "Reliable professional services in Nearby City One, ST.",
  },
  {
    slug: "nearby-city-two",
    city: "Nearby City Two",
    state: "ST",
    heroTitle: "Nearby City Two Service Experts",
    heroDescription: "Quality workmanship and dependable service for Nearby City Two residents.",
    introParagraphs: [
      "We have built a strong reputation in Nearby City Two for our commitment to quality.",
      "Whether it's a small project or a major renovation, our team is ready to serve Nearby City Two.",
    ],
    introImagePlaceholderLabel: "Nearby City Two Map / Local Image Placeholder",
    whyChooseCards: [
      {
        title: "Local Expertise",
        description: "We understand the unique needs of properties in Nearby City Two.",
      },
      {
        title: "Reliable Service",
        description: "Our team shows up on time and completes work to the highest standards.",
      },
      {
        title: "Experienced Professionals",
        description: "Trained crews handle every project with precision and care.",
      },
      {
        title: "Clear Communication",
        description: "We keep you informed from quote to completion.",
      },
    ],
    reviewsHeading: "What Nearby City Two Customers Are Saying",
    reviewsDescription: "Read reviews from homeowners and businesses in Nearby City Two.",
    faqs: [
      {
        question: "Do you offer free estimates in Nearby City Two?",
        answer: "Yes, we provide free quotes for all projects.",
      },
    ],
    seoTitle: "Services in Nearby City Two | Your Business Name",
    seoDescription: "Expert services for homes and businesses in Nearby City Two.",
  },
  {
    slug: "nearby-city-three",
    city: "Nearby City Three",
    state: "ST",
    heroTitle: "Services in Nearby City Three",
    heroDescription: "Your trusted local partner in Nearby City Three.",
    introParagraphs: [
      "Delivering unmatched service quality to the Nearby City Three community.",
      "We take pride in our work and strive to exceed expectations on every project in Nearby City Three.",
    ],
    introImagePlaceholderLabel: "Nearby City Three Map / Local Image Placeholder",
    whyChooseCards: [
      {
        title: "Local Expertise",
        description: "We understand the unique needs of properties in Nearby City Three.",
      },
      {
        title: "Reliable Service",
        description: "Our team shows up on time and completes work to the highest standards.",
      },
      {
        title: "Experienced Professionals",
        description: "Trained crews handle every project with precision and care.",
      },
      {
        title: "Clear Communication",
        description: "We keep you informed from quote to completion.",
      },
    ],
    reviewsHeading: "What Nearby City Three Customers Are Saying",
    reviewsDescription: "Read reviews from homeowners and businesses in Nearby City Three.",
    faqs: [
      {
        question: "How quickly can you start a project here?",
        answer: "Contact us for our current availability in Nearby City Three.",
      },
    ],
    seoTitle: "Services in Nearby City Three | Your Business Name",
    seoDescription: "Professional service provider in Nearby City Three, ST.",
  },
  {
    slug: "nearby-city-four",
    city: "Nearby City Four",
    state: "ST",
    heroTitle: "Nearby City Four Services",
    heroDescription: "Dedicated to improving properties across Nearby City Four.",
    introParagraphs: [
      "We are proud to extend our service area to include Nearby City Four.",
      "Our dedicated professionals are ready to assist with your next project in Nearby City Four.",
    ],
    introImagePlaceholderLabel: "Nearby City Four Map / Local Image Placeholder",
    whyChooseCards: [
      {
        title: "Local Expertise",
        description: "We understand the unique needs of properties in Nearby City Four.",
      },
      {
        title: "Reliable Service",
        description: "Our team shows up on time and completes work to the highest standards.",
      },
      {
        title: "Experienced Professionals",
        description: "Trained crews handle every project with precision and care.",
      },
      {
        title: "Clear Communication",
        description: "We keep you informed from quote to completion.",
      },
    ],
    reviewsHeading: "What Nearby City Four Customers Are Saying",
    reviewsDescription: "Read reviews from homeowners and businesses in Nearby City Four.",
    faqs: [
      {
        question: "Do you handle commercial projects in Nearby City Four?",
        answer: "Yes, we handle both residential and commercial projects.",
      },
    ],
    seoTitle: "Services in Nearby City Four | Your Business Name",
    seoDescription: "Top-quality services in Nearby City Four.",
  },
  {
    slug: "nearby-city-five",
    city: "Nearby City Five",
    state: "ST",
    heroTitle: "Expert Services in Nearby City Five",
    heroDescription: "Bringing our expertise to homes and businesses in Nearby City Five.",
    introParagraphs: [
      "Our commitment to excellence extends to all our customers in Nearby City Five.",
      "Trust our experienced team for high-quality service and reliable results in Nearby City Five.",
    ],
    introImagePlaceholderLabel: "Nearby City Five Map / Local Image Placeholder",
    whyChooseCards: [
      {
        title: "Local Expertise",
        description: "We understand the unique needs of properties in Nearby City Five.",
      },
      {
        title: "Reliable Service",
        description: "Our team shows up on time and completes work to the highest standards.",
      },
      {
        title: "Experienced Professionals",
        description: "Trained crews handle every project with precision and care.",
      },
      {
        title: "Clear Communication",
        description: "We keep you informed from quote to completion.",
      },
    ],
    reviewsHeading: "What Nearby City Five Customers Are Saying",
    reviewsDescription: "Read reviews from homeowners and businesses in Nearby City Five.",
    faqs: [
      {
        question: "Why choose us in Nearby City Five?",
        answer: "We bring years of experience and a dedication to customer satisfaction.",
      },
    ],
    seoTitle: "Services in Nearby City Five | Your Business Name",
    seoDescription: "Trusted professional services in Nearby City Five, ST.",
  },
];

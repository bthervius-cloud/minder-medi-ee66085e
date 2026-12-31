export interface ServiceConfig {
  slug: string;
  name: string;
  shortDescription: string;
  heroTitle: string;
  heroDescription: string;
  /** Optional dedicated 1920×1080 hero photograph; defaults to imageUrl. */
  heroImageUrl?: string;
  imageUrl: string;
  imageAlt: string;
  features: string[];
  processSteps: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
  seoTitle: string;
  seoDescription: string;
  schemaServiceType: string;
}

export const servicesConfig: ServiceConfig[] = [
  {
    slug: "primary-service",
    name: "Primary Service",
    shortDescription: "Our main service offering designed to meet your core needs.",
    heroTitle: "Professional Primary Service",
    heroDescription: "High-quality solutions tailored for your residential or commercial property.",
    imageUrl: "/placeholder.svg",
    imageAlt: "Primary Service",
    features: ["Expert Installation", "Quality Materials", "Satisfaction Guaranteed"],
    processSteps: [
      {
        title: "Consultation",
        description: "We discuss your goals and requirements.",
      },
      {
        title: "Execution",
        description: "Our team completes the work efficiently.",
      },
      {
        title: "Review",
        description: "We ensure you are completely satisfied.",
      },
    ],
    faqs: [
      {
        question: "How long does this service take?",
        answer: "Project timelines vary based on scope.",
      },
    ],
    seoTitle: "Primary Service | Your Business Name",
    seoDescription: "Professional primary services for your property.",
    schemaServiceType: "Service",
  },
  {
    slug: "secondary-service",
    name: "Secondary Service",
    shortDescription: "Enhance your property with our specialized secondary service.",
    heroTitle: "Expert Secondary Service",
    heroDescription: "Reliable and efficient service to upgrade your space.",
    imageUrl: "/placeholder.svg",
    imageAlt: "Secondary Service",
    features: ["Custom Designs", "Durable Results", "Fast Turnaround"],
    processSteps: [
      { title: "Planning", description: "Detailed planning and design phase." },
      {
        title: "Installation",
        description: "Professional installation by our experts.",
      },
    ],
    faqs: [
      {
        question: "Do you offer warranties?",
        answer: "Yes, we stand behind our work.",
      },
    ],
    seoTitle: "Secondary Service | Your Business Name",
    seoDescription: "Expert secondary services tailored to your needs.",
    schemaServiceType: "Service",
  },
  {
    slug: "specialty-service",
    name: "Specialty Service",
    shortDescription: "Custom solutions for unique property requirements.",
    heroTitle: "Custom Specialty Services",
    heroDescription: "Unique approaches to solve your specific challenges.",
    imageUrl: "/placeholder.svg",
    imageAlt: "Specialty Service",
    features: ["Tailored Approach", "Specialized Equipment", "Experienced Team"],
    processSteps: [
      { title: "Assessment", description: "Evaluating your unique situation." },
      {
        title: "Implementation",
        description: "Applying our specialized solutions.",
      },
    ],
    faqs: [
      {
        question: "Is this service right for me?",
        answer: "Contact us for a free evaluation.",
      },
    ],
    seoTitle: "Specialty Service | Your Business Name",
    seoDescription: "Custom specialty services for your property.",
    schemaServiceType: "Service",
  },
  {
    slug: "commercial-service",
    name: "Commercial Service",
    shortDescription: "Reliable services scaled for commercial properties and businesses.",
    heroTitle: "Commercial Property Services",
    heroDescription: "Keep your business looking its best with our commercial solutions.",
    imageUrl: "/placeholder.svg",
    imageAlt: "Commercial Service",
    features: ["Flexible Scheduling", "Scalable Solutions", "Dedicated Account Managers"],
    processSteps: [
      {
        title: "Site Visit",
        description: "Comprehensive commercial property assessment.",
      },
      {
        title: "Ongoing Support",
        description: "Scheduled maintenance and service.",
      },
    ],
    faqs: [
      {
        question: "Do you offer contracts?",
        answer: "Yes, we offer flexible commercial agreements.",
      },
    ],
    seoTitle: "Commercial Services | Your Business Name",
    seoDescription: "Professional commercial services for businesses.",
    schemaServiceType: "Service",
  },
  {
    slug: "inspection-service",
    name: "Inspection Service",
    shortDescription: "Thorough inspections to identify issues before they become problems.",
    heroTitle: "Comprehensive Inspections",
    heroDescription: "Detailed evaluations to ensure your property is in top condition.",
    imageUrl: "/placeholder.svg",
    imageAlt: "Inspection Service",
    features: ["Detailed Reports", "Preventative Care", "Expert Advice"],
    processSteps: [
      {
        title: "Inspection",
        description: "Thorough walkthrough of the property.",
      },
      {
        title: "Reporting",
        description: "Providing a detailed condition report.",
      },
    ],
    faqs: [
      {
        question: "How often should I get an inspection?",
        answer: "We recommend annual inspections.",
      },
    ],
    seoTitle: "Inspection Services | Your Business Name",
    seoDescription: "Thorough property inspection services.",
    schemaServiceType: "Service",
  },
  {
    slug: "maintenance-service",
    name: "Maintenance Service",
    shortDescription: "Ongoing maintenance to protect your investment.",
    heroTitle: "Routine Maintenance Programs",
    heroDescription: "Keep everything running smoothly with regular maintenance.",
    imageUrl: "/placeholder.svg",
    imageAlt: "Maintenance Service",
    features: ["Scheduled Visits", "Priority Support", "Cost Savings"],
    processSteps: [
      {
        title: "Setup",
        description: "Establishing a regular maintenance schedule.",
      },
      {
        title: "Service",
        description: "Performing routine checks and upkeep.",
      },
    ],
    faqs: [
      {
        question: "What is included in maintenance?",
        answer: "Routine checks, cleaning, and minor adjustments.",
      },
    ],
    seoTitle: "Maintenance Services | Your Business Name",
    seoDescription: "Reliable ongoing maintenance services.",
    schemaServiceType: "Service",
  },
];

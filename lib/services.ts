import type { Price } from "@/lib/currency";

/**
 * The service catalogue: the single source of truth for the home page
 * services section, the services page and the footer links.
 *
 * Every service is sold through a free consultation, so every call to action
 * leads to the booking page. Only Web Development & Hosting shows a price,
 * and only as a starting point: scope and final price are agreed after the
 * consultation.
 */

/**
 * The starting monthly price for Web Development & Hosting. The rand price is what
 * we invoice; the dollar price is shown to visitors outside South Africa.
 */
export const startingMonthly: Price = { zar: 499.99, usd: 29.99 };

export interface ServiceCategory {
  id: string;
  number: string;
  name: string;
  /** One line: under the name on the home page, the heading on /services. */
  tagline: string;
  /** Longer copy for the services page. */
  description: string;
  includes: string[];
  /**
   * How the price is communicated. "from" shows the starting monthly price;
   * "quoted" shows the line given; null shows no price at all.
   */
  pricing: { kind: "from" } | { kind: "quoted"; text: string } | null;
  cta: { label: string; href: string };
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: "custom-business-solutions",
    number: "01",
    name: "Custom Business Solutions",
    tagline: "Technology tailored to the way your business works.",
    description:
      "We help you choose and implement practical systems for your business, from CRM and ERP solutions to AI-powered automations and custom software.",
    includes: [
      "CRM solutions",
      "ERP solutions",
      "AI automations and solutions",
      "Custom software development",
      "Web applications",
      "Business process automation",
      "Client portals",
      "Booking and scheduling systems",
      "Custom dashboards and reporting",
      "API integrations",
      "Digital transformation consulting",
    ],
    pricing: {
      kind: "quoted",
      text: "Tailored solutions. Quoted according to your specific business needs.",
    },
    cta: { label: "Let's Discuss Your Project", href: "/book" },
  },
  {
    id: "web-development-hosting",
    number: "02",
    name: "Web Development and Hosting",
    tagline:
      "A professionally built and managed website, without the hassle of running it yourself.",
    description:
      "We design, develop, host and maintain your website, giving your business a reliable online home and ongoing technical support.",
    includes: [
      "Professional website design and development",
      "Responsive, mobile-friendly websites",
      "Managed web hosting",
      "Domain management",
      "Business email solutions",
      "Website maintenance",
      "Security and SSL certificates",
      "Website performance optimisation",
      "Search engine optimisation foundations",
      "Ongoing technical support",
    ],
    pricing: { kind: "from" },
    cta: { label: "Let's Build Your Website", href: "/book" },
  },
  {
    id: "digital-marketing-media",
    number: "03",
    name: "Digital Marketing and Media",
    tagline: "Digital campaigns and content that help your business get noticed.",
    description:
      "Build your online visibility with digital marketing and media services shaped around your audience, goals and budget.",
    includes: [
      "Digital marketing strategy",
      "Search engine optimisation",
      "Social media strategy and management",
      "Digital campaign planning",
      "Content creation",
      "Graphic and visual media",
      "Video and promotional media",
      "Campaign performance reporting",
    ],
    pricing: {
      kind: "quoted",
      text: "Scoped to your goals, channels and content needs, then quoted before work begins.",
    },
    cta: { label: "Let's Plan Your Marketing", href: "/book" },
  },
];

/** Footer links, pointing at each category on the services page. */
export const serviceLinks = serviceCategories.map((category) => ({
  href: `/services#${category.id}`,
  label: category.name,
}));

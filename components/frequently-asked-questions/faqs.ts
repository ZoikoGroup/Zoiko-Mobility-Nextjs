export type FaqTopic = {
  title: string;
  items: { q: string; a: string }[];
};

/** Answers follow the copy already published on the About, Safety, Media Resources and related pages. */
export const faqTopics: FaqTopic[] = [
  {
    title: "Company and brands",
    items: [
      {
        q: "What is Zoiko Mobility?",
        a: "Zoiko Mobility Inc is a Zoiko Group company focused on mobility technology. The company develops and operates mobility platforms and is the parent company of Zoiko Rides and DriverXtra.",
      },
      {
        q: "Is Zoiko Mobility the same as Zoiko Rides?",
        a: "No. Zoiko Mobility is the parent company. Zoiko Rides is the rider-facing platform, and DriverXtra is the driver-focused platform.",
      },
      {
        q: "What is DriverXtra?",
        a: "DriverXtra is Zoiko Mobility's driver-focused mobility platform, designed around drivers and transportation partners participating in the delivery of mobility services.",
      },
      {
        q: "Is Zoiko Mobility part of Zoiko Group?",
        a: "Yes. Zoiko Mobility Inc is a Zoiko Group company, operating with a dedicated mobility mandate and clear accountability for its own products, partners and operations.",
      },
      {
        q: "What is Zoiko Mobility's mission?",
        a: "Our mission is to build and operate trusted mobility technology that connects riders, drivers, businesses and transportation partners through accountable, adaptable platforms designed for the realities of each market.",
      },
      {
        q: "What is Zoiko Mobility's vision?",
        a: "We envision mobility that connects people, businesses and communities to opportunity through transportation that is easier to access, safer to navigate and better coordinated across the people and organizations that make movement possible.",
      },
      {
        q: "Where is Zoiko Mobility headquartered?",
        a: "Zoiko Mobility's corporate headquarters is in Sacramento, California, United States, with a European headquarters in London, United Kingdom.",
      },
    ],
  },
  {
    title: "Mobility and availability",
    items: [
      {
        q: "Where are services available?",
        a: "Availability is determined by the relevant operating brand, service and jurisdiction, subject to applicable local requirements. Corporate or regional office locations do not indicate active service coverage in that city.",
      },
    ],
  },
  {
    title: "Partnerships",
    items: [
      {
        q: "How can organizations partner with Zoiko Mobility?",
        a: "Visit the Become a Partner page to explore our partnership areas. Opportunities depend on the proposed collaboration, market requirements and approved program scope.",
      },
    ],
  },
  {
    title: "Safety and trust",
    items: [
      {
        q: "How does Zoiko Mobility approach safety?",
        a: "Safety principles are designed into the mobility experience from the start, with appropriate identity, incident, support and operational processes.",
      },
      {
        q: "How does Zoiko Mobility use AI or automation?",
        a: "Automation is used to improve speed and consistency, but decisions that materially affect people require appropriate rules, evidence, oversight and escalation.",
      },
    ],
  },
  {
    title: "Contact and resources",
    items: [
      {
        q: "How do I contact Zoiko Mobility?",
        a: "Use our Contact page to find the right route for corporate inquiries. For a rider or driver account concern, use the relevant operating brand's verified support channel.",
      },
      {
        q: "Where can I find press materials?",
        a: "Visit the Media Resources page for approved corporate information, along with the current status of logos, the fact sheet and media inquiries.",
      },
      {
        q: "How can I raise a privacy or accessibility concern?",
        a: "Visit the Privacy page for guidance on privacy questions and requests, or the Accessibility page for guidance on reporting a barrier. You do not need to disclose a diagnosis or medical history to explain a barrier.",
      },
    ],
  },
];

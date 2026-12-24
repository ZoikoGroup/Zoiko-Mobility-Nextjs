import FaqList from "@/components/partnerships/FaqList";

const faqs = [
  {
    q: "What is Zoiko Mobility's approach to public-sector collaboration?",
    a: "Zoiko Mobility's approach is to evaluate appropriate collaboration in line with local transportation requirements, public-policy constraints and operational readiness.",
  },
  {
    q: "Does this page confirm service availability in my city?",
    a: "No. The areas described here are discussion topics, not a list of deployed services or agreed projects.",
  },
  {
    q: "Can a public authority discuss a potential partnership?",
    a: "Yes. Share a high-level organizational need through the approved partnership inquiry channel. An inquiry does not imply any commitment or timeline.",
  },
  {
    q: "Is an inquiry a tender submission?",
    a: "No. An initial inquiry is not a tender submission, procurement decision, contract, endorsement or commitment to deploy services. Follow the applicable official procurement process for formal opportunities.",
  },
  {
    q: "What information should an organization prepare?",
    a: "Prepare a high-level description of the institutional need and the relevant local and operational requirements. Do not include sensitive procurement documents or personal records.",
  },
  {
    q: "Does Zoiko Mobility offer live city integrations?",
    a: "No live city integration is confirmed on this page. Any information exchange or technology coordination would be subject to security, privacy and technical review.",
  },
  {
    q: "How do existing partners follow up?",
    a: "Use your established authorized relationship channel, or visit Partner Enquiries to find the right route.",
  },
  {
    q: "How does Zoiko Mobility approach accessibility?",
    a: "Accessibility needs are part of evaluating local readiness, including the practical conditions required for people to use eligible services. Visit the Accessibility page for more information.",
  },
];

export default function FaqSection() {
  return <FaqList title="Questions about cities and public-sector collaboration." faqs={faqs} />;
}

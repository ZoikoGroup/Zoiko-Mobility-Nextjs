import FaqList from "@/components/partnerships/FaqList";

const faqs = [
  {
    q: "What is Zoiko Mobility's business mobility approach?",
    a: "Zoiko Mobility is focused on technology that connects mobility participants. Business mobility is the coordination of transportation needs for an organization, and any commercial arrangement depends on an approved program and local requirements.",
  },
  {
    q: "Who is this page for?",
    a: "This page is for organizations considering transportation needs for employees, customers, guests and business partners. Individual riders and drivers can explore Zoiko Rides or DriverXtra.",
  },
  {
    q: "Can my organization book rides here?",
    a: "No. This page explains how organizations can explore business mobility. For an individual journey, explore the appropriate operating brand.",
  },
  {
    q: "Where is business mobility available?",
    a: "Available arrangements depend on the service, market and operating model. An inquiry is not confirmation of service availability.",
  },
  {
    q: "Can I get corporate billing or reporting?",
    a: "No billing or reporting capability is confirmed on this page. Any such needs would be considered when reviewing scope, market, operational and technical fit.",
  },
  {
    q: "How do we discuss a potential relationship?",
    a: "Select Discuss business mobility to find the partnership inquiry route. An inquiry is a request for consideration, not confirmation of eligibility, acceptance or a commercial agreement.",
  },
  {
    q: "What information should we prepare?",
    a: "Consider your organization type, primary mobility needs, operating regions, expected journey patterns and relevant operating constraints. Do not share passenger names, locations, itineraries or employee records.",
  },
  {
    q: "I am already a partner. What should I do?",
    a: "Use your established authorized relationship channel, or visit Partner Enquiries to find the right route.",
  },
];

export default function FaqSection() {
  return <FaqList title="Frequently asked questions" faqs={faqs} />;
}

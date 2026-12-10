import Image from "next/image";
import { AnimatedSection, Container, ArrowLink } from "@/components/shared";

const paths = [
  {
    title: "Riders",
    description: "Explore the rider-facing brand for eligible journey experiences.",
    linkLabel: "Explore Zoiko Rides",
    href: "/brands/zoiko-rides",
    image: "/images/mobility-platform/place-riders.webp",
    alt: "Woman standing on a city street beside a taxi, looking at her phone",
  },
  {
    title: "Drivers",
    description: "Explore technology designed around drivers and transportation partners.",
    linkLabel: "Explore DriverXtra",
    href: "/brands/driverxtra",
    image: "/images/mobility-platform/place-drivers.webp",
    alt: "Young man smiling while sitting behind the steering wheel of a vehicle",
  },
  {
    title: "Organizations",
    description: "Explore mobility use cases for businesses, subject to applicable commercial and market readiness.",
    linkLabel: "Explore business mobility",
    href: "/business-and-public-sector/business-mobility",
    image: "/images/mobility-platform/place-organizations.webp",
    alt: "Group of professionals collaborating in a bright office",
  },
  {
    title: "Fleet & transportation partners",
    description: "Learn about potential participation through approved partnership models.",
    linkLabel: "Explore fleet and transportation partnerships",
    href: "/partners/fleet-and-transportation",
    image: "/images/mobility-platform/place-fleet-partners.webp",
    alt: "Row of white delivery vans parked outdoors",
  },
];

export default function ParticipationSection() {
  return (
    <AnimatedSection className="bg-white py-16 sm:py-24">
      <div id="participation" className="scroll-mt-24" />
      <Container>
        <h2 className="max-w-xl text-3xl font-bold tracking-tight text-brand-purple-dark sm:text-4xl">
          Find your place in the mobility ecosystem
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {paths.map((item) => (
            <div key={item.title} className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white">
              <div className="relative aspect-256/144 w-full">
                <Image src={item.image} alt={item.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-6">
                <h3 className="text-lg font-semibold text-brand-purple-dark">{item.title}</h3>
                <p className="text-sm leading-relaxed text-gray-600">{item.description}</p>
                <ArrowLink href={item.href} className="mt-1">
                  {item.linkLabel}
                </ArrowLink>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </AnimatedSection>
  );
}

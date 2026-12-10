import Image from "next/image";
import { AnimatedSection, Container } from "@/components/shared";
import { MenuIcon } from "@/components/layout/menus/icons";
import type { MenuIconName } from "@/components/layout/menus/icons";

const capabilities: { icon: MenuIconName; title: string; description: string; image: string; alt: string }[] = [
  {
    icon: "person",
    title: "Ride Platforms",
    description: "Rider technology detail and the verified Zoiko Rides handoff.",
    image: "/images/mobility-technology/related-ride-platforms.webp",
    alt: "Passenger looking at a smartphone while riding in the back seat of a cab",
  },
  {
    icon: "steering-wheel",
    title: "Driver Technology",
    description: "Driver technology detail and the verified DriverXtra handoff.",
    image: "/images/mobility-technology/related-driver-technology.webp",
    alt: "Driver sitting attentively behind the wheel of a vehicle in daylight",
  },
  {
    icon: "people",
    title: "Partner Ecosystem",
    description: "The partner model, distinct from this technology capability overview.",
    image: "/images/mobility-technology/related-partner-ecosystem.webp",
    alt: "Aerial view of fleet vans parked in orderly rows",
  },
];

export default function RelatedCapabilitiesSection() {
  return (
    <AnimatedSection className="bg-white py-16 sm:py-24">
      <Container>
        <h2 className="text-3xl font-bold tracking-tight text-brand-purple-dark sm:text-4xl">Related capabilities</h2>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {capabilities.map((item) => (
            <div
              key={item.title}
              className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_2px_12px_rgba(28,17,64,0.08)]"
            >
              <div className="relative aspect-[376/212] w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col gap-3 p-8">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-orange/15 text-brand-orange-dark">
                  <MenuIcon name={item.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-2 text-lg font-semibold text-brand-purple-dark">{item.title}</h3>
                <p className="text-sm leading-relaxed text-gray-600">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </AnimatedSection>
  );
}

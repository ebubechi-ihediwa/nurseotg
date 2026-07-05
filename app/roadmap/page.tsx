import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Roadmap from "@/components/Roadmap";
import ContactCTA from "@/components/ContactCTA";

export const metadata: Metadata = {
  title: "Roadmap — Askia Health",
  description: "What Askia Health is building next, from the current beta chatbot to full HIPAA compliance and clinic partnerships.",
};

export default function RoadmapPage() {
  return (
    <>
      <PageHero
        eyebrow="Roadmap"
        title="What we're building next"
        body="A staged path from private beta to a fully compliant, clinically-partnered health platform."
      />
      <Roadmap />
      <ContactCTA />
    </>
  );
}

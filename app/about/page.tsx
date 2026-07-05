import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Market from "@/components/Market";
import Testimonials from "@/components/Testimonials";
import Team from "@/components/Team";
import TrustCompliance from "@/components/TrustCompliance";
import ContactCTA from "@/components/ContactCTA";

export const metadata: Metadata = {
  title: "About — Askia Health",
  description: "Askia Health is building accessible, caring AI health support — the team, the mission, and where we are.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Healthcare that feels human again"
        body="Askia Health is a Nigeria-based startup building AI-powered symptom guidance and mental wellness support, available 24/7."
      />
      <Market />
      <Testimonials />
      <Team />
      <TrustCompliance />
      <ContactCTA />
    </>
  );
}

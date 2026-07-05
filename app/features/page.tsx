import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Features from "@/components/Features";
import AITechnology from "@/components/AITechnology";
import Infrastructure from "@/components/Infrastructure";
import ContactCTA from "@/components/ContactCTA";

export const metadata: Metadata = {
  title: "Features — Askia Health",
  description: "Symptom support, mental wellness, health insights, and doctor-ready reports — the Askia Health feature set.",
};

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        eyebrow="Features"
        title="Everything you need to feel heard"
        body="Symptom guidance, mental wellness support, and health tracking — all in one caring conversation."
      />
      <Features />
      <AITechnology />
      <Infrastructure />
      <ContactCTA />
    </>
  );
}

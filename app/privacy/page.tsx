import type { Metadata } from "next";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Privacy Policy — Askia Health",
  description: "How Askia Health collects, uses, and protects your conversation and account data.",
};

const sections = [
  {
    title: "1. Introduction",
    body: [
      "This policy explains how Askia Health collects, uses, and protects data when you use our AI-powered symptom guidance and mental wellness platform.",
    ],
  },
  {
    title: "2. Information we collect",
    body: [
      "Conversation data: the messages you send during a session, including any symptoms or health information you choose to share.",
      "Account information: name, email, and phone number used to create and secure your account.",
      "Usage data: device information and general usage patterns used to improve the product.",
    ],
  },
  {
    title: "3. How we use your information",
    body: [
      "To provide symptom guidance, mental wellness support, and health tracking within the app.",
      "To generate doctor-ready summaries when you request them.",
      "To improve our models using de-identified, aggregated conversation data.",
      "To review flagged high-risk conversations with clinical advisors, solely to improve safety.",
    ],
  },
  {
    title: "4. Data sharing and disclosure",
    body: [
      "We do not sell your conversation or health data to third parties.",
      "We do not share identifiable health information with employers, insurers, or advertisers.",
      "Data may be disclosed where required by law, or to prevent serious harm to you or others.",
    ],
  },
  {
    title: "5. Data security",
    body: [
      "Conversation and account data are encrypted in transit and at rest, with access restricted to systems and personnel that need it to operate the service.",
    ],
  },
  {
    title: "6. Data retention",
    body: [
      "Your conversation history is retained for as long as your account is active. You can export or delete your data at any time from your account settings.",
    ],
  },
  {
    title: "7. Your rights",
    body: [
      "You may request access to, correction of, or deletion of your data at any time by contacting us at charles@askiahealth.com.",
    ],
  },
  {
    title: "8. Compliance status",
    body: [
      "Askia Health is built with HIPAA-aligned security practices — encryption, access controls, and audit logging — from day one. We are formalizing full HIPAA compliance certification as we move out of private beta, and will update this section as that status changes.",
    ],
  },
  {
    title: "9. Children's privacy",
    body: [
      "Askia Health is not directed at children under 16. We do not knowingly collect data from children.",
    ],
  },
  {
    title: "10. Changes to this policy",
    body: [
      "We will update this page when our data practices change materially, and update the effective date below.",
    ],
  },
  {
    title: "11. Contact us",
    body: ["Questions about this policy can be sent to charles@askiahealth.com."],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" body="Effective: July 2026" />
      <section className="py-16 px-6 max-w-3xl mx-auto flex flex-col gap-10">
        {sections.map((s) => (
          <div key={s.title}>
            <h2 className="text-lg font-semibold text-slate-900 mb-4">{s.title}</h2>
            <ul className="flex flex-col gap-3">
              {s.body.map((line) => (
                <li key={line} className="text-sm text-slate-500 leading-relaxed">
                  {line}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </>
  );
}

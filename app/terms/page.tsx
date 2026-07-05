import type { Metadata } from "next";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Terms of Service — Askia Health",
  description: "The terms governing use of the Askia Health AI health guidance platform.",
};

const sections = [
  {
    title: "1. Acceptance of terms",
    body: [
      "By accessing or using Askia Health, you agree to these Terms of Service and to our Medical Disclaimer.",
    ],
  },
  {
    title: "2. Description of service",
    body: [
      "Askia Health provides AI-powered conversational symptom guidance and mental wellness support. It is a decision-support tool and does not provide medical diagnosis, treatment, or emergency care. See our Medical Disclaimer for full detail.",
    ],
  },
  {
    title: "3. Eligibility",
    body: [
      "You must be 16 or older to create an account. If you are using Askia Health to support a minor, you are responsible for supervising that use.",
    ],
  },
  {
    title: "4. Subscription and free plan",
    body: [
      "Askia Health offers a free forever plan with core features, and an optional premium subscription with additional features such as extended health insights and doctor-ready reports. You can cancel a paid subscription at any time.",
    ],
  },
  {
    title: "5. User responsibilities",
    body: [
      "You agree to use Askia Health for personal health guidance only, and not to rely on it in place of professional care or emergency services.",
    ],
  },
  {
    title: "6. Service availability",
    body: [
      "We aim for high availability but do not guarantee uninterrupted access. Askia Health is currently in private beta, and features may change as we refine the product.",
    ],
  },
  {
    title: "7. Limitation of liability",
    body: [
      "Askia Health is a decision-support tool, not a medical provider. To the maximum extent permitted by law, we are not liable for outcomes resulting from reliance on Askia Health guidance in place of professional medical care.",
    ],
  },
  {
    title: "8. Termination",
    body: [
      "You may close your account at any time. We may suspend accounts that violate these terms or misuse the platform.",
    ],
  },
  {
    title: "9. Governing law",
    body: ["These terms are governed by the laws of the Federal Republic of Nigeria."],
  },
  {
    title: "10. Changes to these terms",
    body: [
      "We may update these terms as the product evolves. Material changes will be communicated to active users before taking effect.",
    ],
  },
  {
    title: "11. Contact",
    body: ["Questions about these terms can be sent to charles@askiahealth.com."],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of Service" body="Effective: July 2026" />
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

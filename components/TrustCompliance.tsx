import { Lock, UserCheck, ShieldAlert, FileCheck2 } from "lucide-react";

const commitments = [
  {
    icon: Lock,
    title: "Encrypted end to end",
    body: "Conversations and account data are encrypted in transit and at rest, with strict access controls.",
  },
  {
    icon: ShieldAlert,
    title: "Not a diagnosis, ever",
    body: "Askia Health gives guidance and triage, never a diagnosis or prescription — high-risk symptoms are always routed to in-person care.",
  },
  {
    icon: UserCheck,
    title: "You control your data",
    body: "You can export or delete your conversation history at any time from your account.",
  },
  {
    icon: FileCheck2,
    title: "Working toward HIPAA compliance",
    body: "We're built with HIPAA-aligned security practices from day one, and are formalizing compliance certification as we exit private beta.",
  },
];

export default function TrustCompliance() {
  return (
    <section id="trust" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-16 max-w-3xl text-center mx-auto">
        <span className="no-label mb-4">Trust &amp; Compliance</span>
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">
          Your privacy is sacred to us
        </h2>
        <p className="text-lg text-slate-500 leading-relaxed">
          We&apos;d rather tell you exactly where we are in our compliance
          journey than make a claim we can&apos;t back up.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        {commitments.map(({ icon: Icon, title, body }) => (
          <div key={title} className="no-card p-6">
            <Icon className="w-6 h-6 text-teal-600 mb-4" strokeWidth={2} />
            <div className="text-sm font-semibold text-slate-900 mb-2">{title}</div>
            <p className="text-slate-500 text-xs leading-relaxed">{body}</p>
          </div>
        ))}
      </div>

      <div className="no-card p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-slate-500">
          Read our{" "}
          <a href="/privacy" className="text-teal-600 hover:underline font-medium">
            Privacy Policy
          </a>
          ,{" "}
          <a href="/terms" className="text-teal-600 hover:underline font-medium">
            Terms of Service
          </a>
          , and{" "}
          <a href="/medical-disclaimer" className="text-teal-600 hover:underline font-medium">
            Medical Disclaimer
          </a>
          .
        </p>
        <a href="/contact" className="no-btn-outline px-6 py-2.5 text-sm whitespace-nowrap">
          Request Security Overview
        </a>
      </div>
    </section>
  );
}

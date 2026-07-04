const columns = [
  {
    title: "What the AI does",
    items: [
      "Conversational symptom triage — not diagnosis",
      "Mood and stress pattern tracking across conversations",
      "Plain-language explanations of possible next steps",
      "Doctor-ready conversation summaries on request",
    ],
  },
  {
    title: "Safety guardrails",
    items: [
      "High-risk or ambiguous symptoms are routed to a clear 'seek in-person care' recommendation",
      "The assistant never claims to diagnose or prescribe treatment",
      "Flagged conversations are reviewed with clinical advisors to improve safety",
      "Crisis-language detection routes users to emergency resources immediately",
    ],
  },
  {
    title: "Models and techniques",
    items: [
      "Large language models fine-tuned for empathetic, evidence-informed triage",
      "Retrieval-augmented responses grounded in clinical reference sources",
      "Sentiment and stress-pattern analysis for mental wellness tracking",
      "Continuous evaluation against clinician-reviewed test cases",
    ],
  },
];

export default function AITechnology() {
  return (
    <section id="ai-technology" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-16 max-w-3xl text-center mx-auto">
        <span className="no-label mb-4">AI Technology</span>
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">
          Built to listen carefully, not guess confidently
        </h2>
        <p className="text-lg text-slate-500 leading-relaxed">
          For a symptom-checking assistant, the most important design
          decision isn&apos;t what it says — it&apos;s knowing when to say
          &quot;please see a doctor&quot; instead.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        {columns.map((col) => (
          <div key={col.title} className="no-card p-6">
            <div className="text-sm font-semibold text-slate-900 mb-4">{col.title}</div>
            <ul className="flex flex-col gap-3">
              {col.items.map((item) => (
                <li key={item} className="text-sm text-slate-500 leading-relaxed flex gap-2">
                  <span className="text-teal-600 mt-1">&bull;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

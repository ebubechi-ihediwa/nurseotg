const facts = [
  {
    title: "Target users",
    body: "Individuals seeking fast, accessible symptom guidance and mental wellness support, especially where in-person care is scarce or slow to reach.",
  },
  {
    title: "Launch market",
    body: "Nigeria, starting in Abuja, with expansion planned across other underserved regions.",
  },
  {
    title: "Revenue model",
    body: "A free forever plan for basic support, with a premium subscription unlocking health insights, doctor-ready reports, and deeper conversation history.",
  },
  {
    title: "Growth plan",
    body: "Grow organically through word of mouth during private beta, then partner with clinics and employers who want to offer this as a wellness benefit.",
  },
];

export default function Market() {
  return (
    <section id="market" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-slate-50 rounded-3xl">
      <div className="mb-16 max-w-3xl text-center mx-auto pt-4">
        <span className="no-label mb-4">Market Opportunity</span>
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">
          Accessible care, especially where it's scarce
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 pb-4">
        {facts.map((f) => (
          <div key={f.title} className="no-card p-6">
            <div className="text-sm font-semibold text-slate-900 mb-3">{f.title}</div>
            <p className="text-sm text-slate-500 leading-relaxed">{f.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

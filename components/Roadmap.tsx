const phases = [
  { phase: "Phase 1", title: "Symptom & wellness chatbot (live in beta)", done: true },
  { phase: "Phase 2", title: "Doctor-ready report generation", done: true },
  { phase: "Phase 3", title: "Formal HIPAA compliance certification", done: false },
  { phase: "Phase 4", title: "Clinic & employer partnership pilots", done: false },
  { phase: "Phase 5", title: "Multi-language support", done: false },
  { phase: "Phase 6", title: "Regional expansion beyond Nigeria", done: false },
];

export default function Roadmap() {
  return (
    <section id="roadmap" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-16 max-w-2xl mx-auto text-center">
        <span className="no-label mb-4">Roadmap</span>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
          What we're building next
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {phases.map((p) => (
          <div key={p.phase} className="no-card p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
                {p.phase}
              </span>
              {p.done && (
                <span className="text-[10px] uppercase tracking-wider text-orange-500 font-bold">
                  In progress
                </span>
              )}
            </div>
            <div className="text-base font-semibold text-slate-900">{p.title}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

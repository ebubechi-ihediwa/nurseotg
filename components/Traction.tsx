const stats = [
  { value: "500+", label: "Beta conversations" },
  { value: "100+", label: "People who feel heard" },
  { value: "4.8/5", label: "Early user rating" },
  { value: "Private Beta", label: "Current stage" },
];

export default function Traction() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-16 max-w-3xl text-center mx-auto">
        <span className="no-label mb-4">Traction / Beta Status</span>
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">
          Early, honest numbers
        </h2>
        <p className="text-lg text-slate-500 leading-relaxed">
          We&apos;d rather show you where we actually are than imply scale we
          haven&apos;t reached yet.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((s) => (
          <div key={s.label} className="no-card p-6 text-center">
            <div className="text-2xl font-bold text-teal-600 mb-2">{s.value}</div>
            <div className="text-slate-500 text-sm">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

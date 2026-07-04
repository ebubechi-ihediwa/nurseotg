export default function PageHero({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body?: string;
}) {
  return (
    <section className="no-section-bg pt-16 pb-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <span className="no-label mb-4">{eyebrow}</span>
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight mb-6">{title}</h1>
        {body && <p className="text-lg text-slate-500 leading-relaxed max-w-2xl mx-auto">{body}</p>}
      </div>
    </section>
  );
}

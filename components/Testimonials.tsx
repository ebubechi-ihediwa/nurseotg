const quotes = [
  {
    initials: "SC",
    name: "Sarah Chen",
    role: "Early access user",
    quote:
      "I used to panic at 2am when my kids got sick. Askia Health helped me understand their symptoms and decide whether we needed urgent care that night.",
  },
  {
    initials: "LT",
    name: "Lisa Thompson",
    role: "Early access user",
    quote:
      "The 24/7 availability is what matters most to me. It's become my go-to for a quick check-in on how I'm doing, especially late at night.",
  },
  {
    initials: "MJ",
    name: "Marcus J.",
    role: "Early access user, mental health focus",
    quote:
      "It's helped me notice patterns in my stress levels I wasn't tracking before. I bring what I learn to my actual therapy sessions.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-slate-50 rounded-3xl">
      <div className="text-center max-w-2xl mx-auto mb-12 pt-4">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
          What our first users are saying
        </h2>
        <p className="text-slate-500 leading-relaxed">
          Real feedback from people in our private beta — sized honestly to
          where we actually are.
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-5 pb-4">
        {quotes.map((q) => (
          <div key={q.name} className="no-card p-8">
            <p className="text-slate-700 leading-relaxed mb-6">&ldquo;{q.quote}&rdquo;</p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-500 to-orange-400 flex items-center justify-center text-white text-xs font-bold">
                {q.initials}
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-900">{q.name}</div>
                <div className="text-xs text-slate-500">{q.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

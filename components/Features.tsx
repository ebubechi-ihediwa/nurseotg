import { MessageSquare, Activity, TrendingUp, FileText, Clock, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: MessageSquare,
    color: "from-teal-500 to-teal-400",
    title: "Symptom Support",
    body: "Describe your symptoms and get instant, evidence-informed guidance on next steps.",
    cta: "Start Assessment",
  },
  {
    icon: Activity,
    color: "from-orange-500 to-orange-400",
    title: "Mental Wellness",
    body: "Compassionate support for anxiety, stress, and emotional care, day or night.",
    cta: "Get Support",
  },
  {
    icon: TrendingUp,
    color: "from-teal-600 to-orange-400",
    title: "Health Insights",
    body: "Track symptoms and trends over time to understand your health better.",
    cta: "View Analytics",
  },
  {
    icon: FileText,
    color: "from-orange-400 to-teal-500",
    title: "Doctor-Ready Reports",
    body: "Export a clear summary of your conversation history to share with your physician.",
    cta: "Generate Reports",
  },
  {
    icon: Clock,
    color: "from-teal-500 to-teal-400",
    title: "24/7 Availability",
    body: "Get support anytime, anywhere — no appointments needed, no waiting rooms.",
    cta: "Access Now",
  },
  {
    icon: ShieldCheck,
    color: "from-orange-500 to-orange-400",
    title: "Security-First by Design",
    body: "Encrypted end-to-end, built with HIPAA-aligned practices as we work toward full compliance.",
    cta: "View Security",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-12 md:py-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Healthcare that <span className="no-heading-gradient">understands you</span>
          </h2>
          <p className="text-xl text-slate-500 leading-relaxed">
            Intelligent technology with human warmth. Feel heard, not processed.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map(({ icon: Icon, color, title, body, cta }) => (
            <div key={title} className="no-card p-5 md:p-6 flex flex-col h-full">
              <div
                className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-6 shadow-sm`}
              >
                <Icon className="w-5 h-5 text-white" />
              </div>
              <div className="text-xl font-semibold mb-3 text-slate-900">{title}</div>
              <p className="text-slate-500 leading-relaxed text-sm flex-1 mb-4">{body}</p>
              <span className="text-sm font-semibold text-teal-600">{cta} &rarr;</span>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-slate-400 mt-10">
          Advanced technology &middot; Clinically informed &middot; Built with empathy
        </p>
      </div>
    </section>
  );
}

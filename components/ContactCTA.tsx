import Link from "next/link";
import { Heart } from "lucide-react";

export default function ContactCTA() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="no-card no-section-bg rounded-3xl px-8 py-16 text-center">
        <span className="no-label mb-4">Join 100+ people who feel heard</span>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
          Ready to feel supported again?
        </h2>
        <p className="text-lg text-slate-500 leading-relaxed mb-10 max-w-xl mx-auto">
          Get simple, caring answers. Start your first conversation free.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-5 mb-6">
          <Link href="/contact" className="no-btn-primary h-14 px-10 text-base">
            <Heart className="w-5 h-5" />
            Start Free Consultation
          </Link>
          <Link href="/roadmap" className="no-btn-outline h-14 px-10 text-base">
            See How It Works
          </Link>
        </div>
        <p className="text-sm text-slate-500">
          No credit card &middot; Free forever plan &middot; Cancel anytime
        </p>
      </div>
    </section>
  );
}

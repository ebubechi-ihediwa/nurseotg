import Link from "next/link";
import { CircleCheck, ShieldCheck, Heart, MessageCircle } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden no-section-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="no-label">Private Beta</span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-50 text-orange-600 text-sm font-medium">
                Early Access
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight leading-[1.1]">
              Feel heard. Get guidance fast.
            </h1>

            <p className="text-xl text-slate-500 max-w-xl leading-relaxed">
              Get quick, caring answers about symptoms and mental wellness.
              Available 24/7 — never a replacement for your doctor, always a
              starting point.
            </p>

            <div className="flex flex-col gap-3">
              {["Fast symptom guidance", "Caring mental health support", "Private and secure"].map((f) => (
                <div key={f} className="flex items-center gap-3 text-slate-800">
                  <CircleCheck className="w-5 h-5 text-teal-600 flex-shrink-0" />
                  <span className="text-base">{f}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/contact" className="no-btn-primary h-14 px-10 text-base">
                <Heart className="w-5 h-5" />
                Start Free Consultation
              </Link>
              <Link href="/contact" className="no-btn-outline h-14 px-10 text-base">
                Sign In
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-8 pt-6 border-t border-slate-200">
              <div className="flex items-center gap-2 text-sm">
                <ShieldCheck className="w-5 h-5 text-teal-600" />
                <span className="text-slate-500">HIPAA-aligned security</span>
              </div>
              <div>
                <div className="font-bold text-xl text-slate-900">4.8/5</div>
                <div className="text-slate-500 text-sm">early user rating</div>
              </div>
              <div>
                <div className="font-bold text-xl text-slate-900">500+</div>
                <div className="text-slate-500 text-sm">beta conversations</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-gradient-to-br from-teal-50 to-orange-50 aspect-[4/3] flex items-center justify-center">
              <MessageCircle className="w-24 h-24 text-teal-300" strokeWidth={1} />
            </div>
            <div className="absolute bottom-6 left-6 right-6 bg-white rounded-2xl p-5 shadow-lg border border-slate-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-teal-500 to-orange-400 flex items-center justify-center flex-shrink-0">
                  <Heart className="w-6 h-6 text-white" fill="white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-slate-900 mb-1.5">
                    &ldquo;How can I help you today?&rdquo;
                  </div>
                  <div className="text-xs text-slate-500 leading-relaxed">
                    I&apos;m here to listen and provide caring support.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

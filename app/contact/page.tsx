import type { Metadata } from "next";
import { Mail, Phone, MapPin } from "lucide-react";
import PageHero from "@/components/PageHero";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact — Askia Health",
  description: "Start a free consultation or reach out to the Askia Health team.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Get in touch"
        body="Questions, partnership inquiries, or ready to start your first conversation? We'd love to hear from you."
      />
      <section className="py-16 px-4 max-w-5xl mx-auto grid md:grid-cols-3 gap-10">
        <div className="md:col-span-2">
          <ContactForm />
        </div>
        <div className="flex flex-col gap-5">
          <div className="no-card p-6">
            <Mail className="w-5 h-5 text-teal-600 mb-3" />
            <div className="text-sm font-semibold text-slate-900 mb-1">Email us</div>
            <a href="mailto:charles@askiahealth.com" className="text-sm text-slate-500 hover:text-teal-600">
              charles@askiahealth.com
            </a>
          </div>
          <div className="no-card p-6">
            <Phone className="w-5 h-5 text-teal-600 mb-3" />
            <div className="text-sm font-semibold text-slate-900 mb-1">Call us</div>
            <a href="tel:+2349153887067" className="text-sm text-slate-500 hover:text-teal-600">
              +234 915 388 7067
            </a>
          </div>
          <div className="no-card p-6">
            <MapPin className="w-5 h-5 text-teal-600 mb-3" />
            <div className="text-sm font-semibold text-slate-900 mb-1">Based in</div>
            <p className="text-sm text-slate-500">Abuja, Nigeria</p>
          </div>
        </div>
      </section>
    </>
  );
}

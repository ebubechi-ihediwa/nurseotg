import Link from "next/link";
import { Linkedin, Globe } from "lucide-react";
import Logo from "./Logo";

const columns = [
  {
    title: "Product",
    links: [
      { href: "/features", label: "Features" },
      { href: "/contact", label: "Dashboard" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/about#testimonials", label: "Testimonials" },
      { href: "/roadmap", label: "Roadmap" },
      { href: "/about#team", label: "Investors & Partners" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/terms", label: "Terms of Service" },
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/medical-disclaimer", label: "Medical Disclaimer" },
    ],
  },
  {
    title: "Support",
    links: [
      { href: "/contact", label: "Get Started" },
      { href: "/contact", label: "Try Demo" },
      { href: "/contact", label: "Help Center" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <Logo />
            <p className="text-sm text-slate-500 mt-4 max-w-xs leading-relaxed">
              Healthcare that feels human again. AI-powered support available
              24/7.
            </p>
            <p className="text-sm text-slate-500 mt-3">Abuja, Nigeria</p>
            <div className="flex items-center gap-4 mt-5 text-slate-400">
              <a href="#" aria-label="LinkedIn" className="hover:text-teal-600">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" aria-label="Website" className="hover:text-teal-600">
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <div className="text-sm font-semibold text-slate-900 mb-4">{col.title}</div>
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-500 hover:text-teal-600 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-slate-200 flex flex-col items-center gap-2 text-center text-xs text-slate-500">
          <p>&copy; 2026 NurseOTGhealth. All rights reserved. Not a substitute for professional medical advice.</p>
          <p>Contact: charles@nurseotghealth.com &middot; Phone: +234 915 388 7067</p>
        </div>
      </div>
    </footer>
  );
}

import { Linkedin, Mail } from "lucide-react";

const team = [
  {
    initials: "C",
    name: "Charles",
    role: "Founder & CEO",
    bio: "Add a short bio here — background, relevant experience, and why you're building Askia Health. A visible founder is one of the strongest trust signals on this page.",
    email: "charles@askiahealth.com",
  },
];

export default function Team() {
  return (
    <section id="team" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-16 max-w-2xl mx-auto text-center">
        <span className="no-label mb-4">Team</span>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
          The people behind Askia Health
        </h2>
        <p className="text-slate-500 leading-relaxed">
          A visible team — with real names and backgrounds — is one of the
          fastest ways to earn trust for a health product.
        </p>
      </div>

      <div className="grid max-w-sm mx-auto gap-6">
        {team.map((member) => (
          <div key={member.name} className="no-card p-8 text-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-teal-500 to-orange-400 flex items-center justify-center mx-auto mb-4">
              <span className="text-xl font-bold text-white">{member.initials}</span>
            </div>
            <div className="text-lg font-semibold text-slate-900">{member.name}</div>
            <div className="text-sm text-teal-600 mb-3">{member.role}</div>
            <p className="text-sm text-slate-500 leading-relaxed mb-4">{member.bio}</p>
            <div className="flex items-center justify-center gap-4 text-slate-400">
              <a href="#" aria-label="LinkedIn" className="hover:text-teal-600">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href={`mailto:${member.email}`} aria-label="Email" className="hover:text-teal-600">
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        ))}
      </div>

      <p className="text-center text-sm text-slate-400 mt-8">
        Adding a technical lead and any clinical advisors here will strengthen this section further.
      </p>
    </section>
  );
}

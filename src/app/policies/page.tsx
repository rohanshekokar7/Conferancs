import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Policies & Guidelines",
  description: "Terms, privacy policy, code of conduct, and paper submission guidelines.",
};

const sections = [
  {
    title: "Terms & Conditions",
    body: "Registration for the Product Innovation & Entrepreneurship Conference is subject to verification and seat availability. Conference delegate fees are non-refundable after 20 Jan 2027; substitutions may be requested via the Secretariat.",
  },
  {
    title: "Privacy Policy",
    body: "We collect only the personal, academic, and billing information submitted through registration and paper submission forms. Data is used strictly for event administration, badges, certificates, and official communications.",
  },
  {
    title: "Code of Conduct",
    body: "The Product Innovation & Entrepreneurship Conference is dedicated to a respectful, inclusive, and harassment-free experience for all participants, speakers, researchers, and volunteers across every venue at IIT Kharagpur.",
  },
  {
    title: "Submission Guidelines",
    body: "Manuscripts must be original, formatted in APA 7th or IEEE style (PDF or DOCX, up to 10 MB), and free from plagiarism. Authors may edit or withdraw submissions until the final deadline.",
  },
];

export default function PoliciesPage() {
  return (
    <main className="min-h-screen bg-[#f4f4f5] pt-28 pb-24">
      <div className="mx-auto max-w-[960px] px-6 lg:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563eb] mb-2">
          Governance
        </p>
        <h1 className="font-space-grotesk font-bold text-3xl sm:text-5xl text-[#0f172a] uppercase tracking-tight mb-10">
          Policies &amp; Guidelines
        </h1>

        <div className="space-y-6">
          {sections.map((s) => (
            <section key={s.title} className="rounded-2xl bg-white p-7 border border-[#e2e8f0] shadow-sm">
              <h2 className="font-space-grotesk text-xl font-bold text-[#0f172a]">{s.title}</h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#475569]">{s.body}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}

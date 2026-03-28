import SectionTitle from "./SectionTitle";
import { portfolioData } from "@/data/portfolioData";

export default function Education() {
  return (
    <section id="education" className="bg-[#f7fbfd] py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionTitle
          eyebrow="Education"
          title="Academic background and learning foundation"
          description="My education has built the academic foundation behind my pharmacy training and practical preparation."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {portfolioData.education.map((item) => (
            <div
              key={item.school}
              className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-700">
                Education
              </p>
              <h3 className="mt-3 text-2xl font-bold text-slate-900">
                {item.school}
              </h3>
              <p className="mt-4 text-lg font-semibold text-pink-500">
                {item.degree}
              </p>
              <p className="mt-2 text-lg text-slate-600">{item.period}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

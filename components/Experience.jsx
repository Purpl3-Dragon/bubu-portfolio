import SectionTitle from "./SectionTitle";
import { portfolioData } from "@/data/portfolioData";

export default function Experience() {
  return (
    <section id="experience" className="bg-[#f7fbfd] py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionTitle
          eyebrow="Experience"
          title="Practical training in pharmacy and hospital environments"
          description="My internship experiences have introduced me to medication support, hospital workflow, patient interaction, and safety-focused responsibilities."
        />

        <div className="grid gap-6">
          {portfolioData.experiences.map((item, index) => (
            <div
              key={item.title}
              className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex flex-col gap-5 md:flex-row md:items-start">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-pink-50 text-lg font-bold text-pink-500">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-lg leading-9 text-slate-600">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

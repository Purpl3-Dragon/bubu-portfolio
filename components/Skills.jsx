import {
  BriefcaseBusiness,
  FileText,
  MessageSquare,
  Monitor,
} from "lucide-react";
import SectionTitle from "./SectionTitle";
import { portfolioData } from "@/data/portfolioData";

const professionalIcons = [
  <BriefcaseBusiness key="1" size={18} />,
  <MessageSquare key="2" size={18} />,
  <BriefcaseBusiness key="3" size={18} />,
  <FileText key="4" size={18} />,
];

const computerIcons = [
  <Monitor key="5" size={18} />,
  <Monitor key="6" size={18} />,
  <Monitor key="7" size={18} />,
  <Monitor key="8" size={18} />,
];

export default function Skills() {
  return (
    <section id="skills" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionTitle
          eyebrow="Skills"
          title="Core strengths and supporting computer skills"
          description="These skills reflect both my pharmacy training and my readiness to work in structured, professional, and healthcare-related environments."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-slate-200 bg-[#f8fbfc] p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-slate-900">
              Professional Skills
            </h3>

            <div className="mt-6 grid gap-4">
              {portfolioData.skills.map((skill, index) => (
                <div
                  key={skill}
                  className="flex items-center gap-4 rounded-2xl bg-white px-5 py-4 shadow-sm ring-1 ring-slate-100"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
                    {professionalIcons[index]}
                  </span>
                  <span className="text-base font-semibold text-slate-700">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] bg-[#fff6f8] p-8 shadow-sm ring-1 ring-pink-100">
            <h3 className="text-2xl font-bold text-slate-900">
              Computer Skills
            </h3>

            <div className="mt-6 grid gap-4">
              {portfolioData.computerSkills.map((skill, index) => (
                <div
                  key={skill}
                  className="flex items-center gap-4 rounded-2xl bg-white px-5 py-4 shadow-sm ring-1 ring-pink-50"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-pink-50 text-pink-500">
                    {computerIcons[index]}
                  </span>
                  <span className="text-base font-semibold text-slate-700">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import SectionTitle from "./SectionTitle";
import { portfolioData } from "@/data/portfolioData";

export default function About() {
  const interests = [
    "Clinical Pharmacy",
    "Patient Counseling",
    "Medication Safety",
    "Hospital Pharmacy",
    "Healthcare Teamwork",
  ];

  return (
    <section id="about" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionTitle
          eyebrow="About"
          title="Building a future in patient care and pharmacy practice"
          description="This portfolio presents my academic background, internship training, and professional strengths in a cleaner healthcare-focused format."
        />

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-slate-900">
              Professional Profile
            </h3>
            <p className="mt-5 text-lg leading-9 text-slate-600">
              {portfolioData.about}
            </p>
          </div>

          <div className="rounded-[2rem] bg-[#f2fbfd] p-8 shadow-sm ring-1 ring-cyan-100">
            <h3 className="text-2xl font-bold text-slate-900">
              Professional Interests
            </h3>

            <div className="mt-5 flex flex-wrap gap-3">
              {interests.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-cyan-100 bg-white px-4 py-2 text-sm font-semibold text-cyan-700 shadow-sm"
                >
                  {item}
                </span>
              ))}
            </div>

            <p className="mt-6 text-lg leading-9 text-slate-600">
              I am eager to strengthen my communication, clinical awareness,
              medication knowledge, and ability to contribute to safe and
              supportive healthcare services.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

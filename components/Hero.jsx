import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function Hero() {
  return (
    <section className="overflow-hidden bg-[#eef7fb]">
      <div className="mx-auto grid min-h-[calc(100vh-76px)] max-w-7xl items-center gap-10 px-6 py-8 lg:grid-cols-[1.08fr_0.92fr] lg:px-8">
        <div className="py-4">
          <p className="mb-4 inline-flex rounded-full border border-cyan-200 bg-white px-4 py-2 text-sm font-semibold text-cyan-700 shadow-sm">
            Welcome to my healthcare portfolio
          </p>

          <h1 className="max-w-2xl text-4xl font-bold leading-[1.05] tracking-tight text-slate-900 md:text-5xl xl:text-6xl">
            Pharmacy Student Ready to Grow in Clinical and Healthcare Practice
          </h1>

          <p className="mt-4 text-lg font-semibold text-cyan-700">
            {portfolioData.name} · {portfolioData.title}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
            {portfolioData.summary}
          </p>

          <div className="mt-7 flex flex-wrap gap-4">
            <a
              href="#experience"
              className="rounded-full bg-pink-500 px-7 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-pink-600"
            >
              View Experience
            </a>

            <a
              href="#about"
              className="rounded-full bg-cyan-600 px-7 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-cyan-700"
            >
              About Me
            </a>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-white bg-white/85 px-4 py-3 shadow-sm">
              <div className="mb-1 flex items-center gap-2 text-cyan-700">
                <Phone size={15} />
                <span className="text-xs font-semibold uppercase tracking-wide">
                  Phone
                </span>
              </div>
              <p className="text-sm text-slate-600">{portfolioData.phone}</p>
            </div>

            <div className="rounded-2xl border border-white bg-white/85 px-4 py-3 shadow-sm">
              <div className="mb-1 flex items-center gap-2 text-cyan-700">
                <Mail size={15} />
                <span className="text-xs font-semibold uppercase tracking-wide">
                  Email
                </span>
              </div>
              <p className="truncate text-sm text-slate-600">
                {portfolioData.email}
              </p>
            </div>

            <div className="rounded-2xl border border-white bg-white/85 px-4 py-3 shadow-sm">
              <div className="mb-1 flex items-center gap-2 text-cyan-700">
                <MapPin size={15} />
                <span className="text-xs font-semibold uppercase tracking-wide">
                  Location
                </span>
              </div>
              <p className="text-sm text-slate-600">{portfolioData.location}</p>
            </div>
          </div>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <div className="absolute right-8 top-8 h-48 w-48 rounded-full bg-pink-200/40 blur-3xl" />
          <div className="absolute bottom-4 left-8 h-48 w-48 rounded-full bg-cyan-200/50 blur-3xl" />

          <div className="relative w-full max-w-[480px] overflow-hidden rounded-[2rem] border border-white/70 bg-white shadow-[0_20px_50px_rgba(20,48,66,0.10)]">
            <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-r from-cyan-600 to-cyan-500" />

            <div className="relative px-7 pb-7 pt-20">
              <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-[1.5rem] border-[8px] border-white bg-[#f8fafc] shadow-lg">
                <Image
                  src="/images/profile.jpg"
                  alt="Rin Bopharoth portrait"
                  width={500}
                  height={700}
                  className="h-[360px] w-full object-cover object-top"
                  priority
                />
              </div>

              <div className="mt-5 rounded-[1.25rem] bg-slate-50 p-5">
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-pink-500">
                  Profile
                </p>
                <h2 className="mt-2 text-2xl font-bold text-slate-900">
                  {portfolioData.name}
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  {portfolioData.title}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

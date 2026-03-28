import { Mail, MapPin, Phone } from "lucide-react";
import SectionTitle from "./SectionTitle";
import { portfolioData } from "@/data/portfolioData";

const contactItems = [
  {
    icon: <Phone size={24} />,
    label: "Phone",
    value: portfolioData.phone,
    href: `tel:${portfolioData.phone.replace(/\s+/g, "")}`,
    bg: "bg-[#f2fbfd]",
    iconColor: "text-cyan-700",
  },
  {
    icon: <Mail size={24} />,
    label: "Email",
    value: portfolioData.email,
    href: portfolioData.socialLinks.email,
    bg: "bg-[#fff6f8]",
    iconColor: "text-pink-500",
  },
  {
    icon: <MapPin size={24} />,
    label: "Location",
    value: portfolioData.location,
    href: "#",
    bg: "bg-[#f8fbfc]",
    iconColor: "text-cyan-700",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionTitle
          eyebrow="Contact"
          title="Let’s connect professionally"
          description="Thank you for visiting my portfolio. Please feel free to contact me for internships, part-time opportunities, or professional connections."
          align="center"
        />

        <div className="grid gap-6 md:grid-cols-3">
          {contactItems.map((item) => (
            <div
              key={item.label}
              className={`rounded-[2rem] p-8 text-center shadow-sm ring-1 ring-slate-100 ${item.bg}`}
            >
              <div
                className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm ${item.iconColor}`}
              >
                {item.icon}
              </div>

              <p className="mt-5 text-xl font-bold text-slate-900">
                {item.label}
              </p>

              {item.label === "Location" ? (
                <p className="mt-3 text-lg leading-8 text-slate-600">
                  {item.value}
                </p>
              ) : (
                <a
                  href={item.href}
                  className="mt-3 block text-lg leading-8 text-slate-600 hover:text-cyan-700"
                >
                  {item.value}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

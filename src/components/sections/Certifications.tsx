import {
  Award,
  GraduationCap,
  Laptop,
  Network,
  ShieldCheck,
} from "lucide-react";

import SectionTitle from "@/components/shared/SectionTitle";
import { certificates } from "@/data/certificates";

function getIcon(category: string) {
  switch (category) {
    case "Microsoft":
      return <Network className="h-8 w-8 text-blue-400" />;

    case "Systems Engineering":
      return <ShieldCheck className="h-8 w-8 text-blue-400" />;

    case "Programming":
      return <Laptop className="h-8 w-8 text-blue-400" />;

    case "Education":
      return <GraduationCap className="h-8 w-8 text-blue-400" />;

    default:
      return <Award className="h-8 w-8 text-blue-400" />;

    case "Software Engineering":
  return <Laptop className="h-8 w-8 text-blue-400" />;  
  }
}

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="bg-slate-900 py-24 text-white"
    >
      <div className="mx-auto max-w-7xl px-6">

        <SectionTitle
          subtitle="CERTIFICATIONS"
          title="Professional Certifications & Training"
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {certificates.map((cert) => (

            <div
              key={cert.title}
              className="rounded-3xl border border-slate-800 bg-slate-950 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-900/20"
            >

              {getIcon(cert.category)}

              <h3 className="mt-6 text-2xl font-bold">
                {cert.title}
              </h3>

              <p className="mt-3 text-slate-400">
                {cert.organization}
              </p>

              <div className="mt-6 flex items-center justify-between">

                <span className="rounded-full bg-blue-500/20 px-4 py-1 text-sm text-blue-400">
                  {cert.category}
                </span>

                <span className="text-slate-400">
                  {cert.year}
                </span>

              </div>

              <div className="mt-8 border-t border-slate-800 pt-6">

                <span className="text-green-400 font-medium">
                  ✓ Verified Professional Training
                </span>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}
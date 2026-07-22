import SectionTitle from "@/components/shared/SectionTitle";
import { skills } from "@/data/skills";

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-slate-900 py-24 text-white"
    >
      <div className="mx-auto max-w-6xl px-6">

        <SectionTitle
          subtitle="SKILLS"
          title="Technical Expertise"
        />

        <div className="space-y-8">

          {skills.map((skill) => (

            <div key={skill.category}>

              <div className="mb-3 flex justify-between">

                <h3 className="text-lg font-semibold">
                  {skill.category}
                </h3>

                <span className="text-blue-400">
                  {skill.level}%
                </span>

              </div>

              <div className="h-3 overflow-hidden rounded-full bg-slate-700">

                <div
                  className="h-full rounded-full bg-blue-500 transition-all duration-700"
                  style={{
                    width: `${skill.level}%`,
                  }}
                />

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}
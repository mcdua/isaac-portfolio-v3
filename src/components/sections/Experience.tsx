"use client";

import { FaBriefcase } from "react-icons/fa";

import { experiences } from "@/data/experience";
import SectionTitle from "@/components/shared/SectionTitle";

export default function Experience() {
  return (
    <section
      id="experience"
      className="bg-slate-950 py-24 text-white"
    >
      <div className="mx-auto max-w-6xl px-6">

        <SectionTitle
          subtitle="EXPERIENCE"
          title="Professional Journey"
        />

        <div className="space-y-10">

          {experiences.map((job) => (
            <div
              key={`${job.company}-${job.period}`}
              className="rounded-3xl border border-slate-800 bg-slate-900 p-8 transition-all duration-300 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-900/20"
            >
              <div className="flex items-start gap-5">

                <div className="rounded-full bg-blue-600 p-4">
                  <FaBriefcase className="text-2xl text-white" />
                </div>

                <div className="flex-1">

                  <h3 className="text-3xl font-bold">
                    {job.role}
                  </h3>

                  <p className="mt-2 font-semibold text-blue-400">
                    {job.company}
                  </p>

                  <p className="text-slate-400">
                    {job.location}
                  </p>

                  <p className="mb-6 text-slate-500">
                    {job.period}
                  </p>

                  <ul className="space-y-2">
                    {job.achievements.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-slate-300"
                      >
                        <span className="mt-1 text-blue-400">✔</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                </div>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
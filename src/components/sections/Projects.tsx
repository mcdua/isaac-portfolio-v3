import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import SectionTitle from "@/components/shared/SectionTitle";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-slate-950 py-24 text-white"
    >
      <div className="mx-auto max-w-7xl px-6">

        <SectionTitle
          subtitle="PROJECTS"
          title="Featured Projects"
        />

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {projects.map((project) => (

            <article
              key={project.title}
              className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-2xl hover:shadow-blue-900/20"
            >
              {/* Image Placeholder */}

              <div className="flex h-56 items-center justify-center bg-slate-800 text-slate-500">
                Project Screenshot
              </div>

              {/* Content */}

              <div className="p-6">

                <h3 className="text-2xl font-bold">
                  {project.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-300">
                  {project.description}
                </p>

                {/* Technologies */}

                <div className="mt-6 flex flex-wrap gap-2">

                  {project.technologies.map((tech) => (

                    <span
                      key={tech}
                      className="rounded-full bg-blue-500/20 px-3 py-1 text-sm font-medium text-blue-400"
                    >
                      {tech}
                    </span>

                  ))}

                </div>

                {/* Buttons */}

                <div className="mt-8 flex items-center justify-between">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-slate-300 transition hover:text-blue-400"
                  >
                    <FaGithub className="text-lg" />
                    GitHub
                  </a>

                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-slate-300 transition hover:text-blue-400"
                  >
                    <ExternalLink size={18} />
                    Live Demo
                  </a>

                </div>

              </div>

            </article>

          ))}

        </div>

      </div>
    </section>
  );
}
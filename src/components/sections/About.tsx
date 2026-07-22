import AnimationWrapper from "@/components/shared/AnimationWrapper";

export default function About() {
  return (
    <section
      id="about"
      className="bg-slate-900 py-24 text-white"
    >
        <AnimationWrapper>
            
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">

          <p className="text-blue-400 uppercase tracking-[4px] font-semibold">
            ABOUT ME
          </p>

          <h2 className="mt-4 text-5xl font-bold">
            Who I Am
          </h2>

        </div>

        <div className="grid gap-16 lg:grid-cols-2 items-center">

          {/* Left */}

          <div>

            <p className="text-lg leading-8 text-slate-300">
              I am Isaac Castro Kwakye McDuah, a Systems Administrator,
              Systems Engineer, Full Stack Developer and Computing Teacher
              based in Accra, Ghana.

              <br /><br />

              I specialize in designing secure IT infrastructures,
              Microsoft 365 administration, networking,
              cybersecurity, cloud technologies, CCTV systems,
              Access Control Systems, AI integration,
              and modern web application development.

              <br /><br />

              My passion is helping schools and organizations use
              technology to improve learning, increase productivity,
              strengthen security, and accelerate digital transformation.
            </p>

          </div>

          {/* Right */}

          <div className="grid grid-cols-2 gap-6">

            <div className="rounded-2xl bg-slate-800 p-8 text-center">
              <h3 className="text-5xl font-bold text-blue-400">
                10+
              </h3>
              <p className="mt-2 text-slate-300">
                Years Experience
              </p>
            </div>

            <div className="rounded-2xl bg-slate-800 p-8 text-center">
              <h3 className="text-5xl font-bold text-blue-400">
                100+
              </h3>
              <p className="mt-2 text-slate-300">
                Projects
              </p>
            </div>

            <div className="rounded-2xl bg-slate-800 p-8 text-center">
              <h3 className="text-5xl font-bold text-blue-400">
                3
              </h3>
              <p className="mt-2 text-slate-300">
                International Schools
              </p>
            </div>

            <div className="rounded-2xl bg-slate-800 p-8 text-center">
              <h3 className="text-5xl font-bold text-blue-400">
                1000+
              </h3>
              <p className="mt-2 text-slate-300">
                Students Taught
              </p>
            </div>

          </div>

        </div>

      </div>

      </AnimationWrapper>

    </section>
  );
}
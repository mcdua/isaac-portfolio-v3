import SectionTitle from "@/components/shared/SectionTitle";
import { services } from "@/data/services";

export default function Services() {
  return (
    <section
      id="services"
      className="py-28 bg-slate-950 text-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <SectionTitle
          subtitle="SERVICES"
          title="What I Can Do"
        />

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {services.map((service) => {

            const Icon = service.icon;

            return (

              <div
                key={service.title}
                className="group rounded-3xl border border-slate-800 bg-slate-900 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/10"
              >

                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600">

                  <Icon className="h-8 w-8 text-white" />

                </div>

                <h3 className="mb-4 text-2xl font-bold">

                  {service.title}

                </h3>

                <p className="leading-8 text-slate-400">

                  {service.description}

                </p>

              </div>

            );

          })}

        </div>

      </div>
    </section>
  );
}
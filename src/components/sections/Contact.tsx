import SectionTitle from "@/components/shared/SectionTitle";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-slate-950 py-28 text-white"
    >
      <div className="mx-auto max-w-7xl px-6">

        <SectionTitle
          subtitle="CONTACT"
          title="Let's Work Together"
        />

        <div className="mx-auto mt-16 max-w-3xl text-center">

          <p className="text-lg leading-8 text-slate-300">
            Whether you need a Systems Administrator,
            Software Engineer, IT Consultant,
            or Computing Teacher, I'd be happy to discuss
            your next project.
          </p>

          <div className="mt-10 space-y-4">

            <p>
              📧 ciacastro.gh@gmail.com
            </p>

            <p>
              📱 +233 241 459 068
            </p>

            <p>
              📍 Accra, Ghana
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}
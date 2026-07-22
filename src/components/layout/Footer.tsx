import {
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
  FaEnvelope,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-12 md:grid-cols-3">

          {/* Brand */}

          <div>

            <h2 className="text-3xl font-bold">
              Isaac
              <span className="text-blue-500">.</span>
            </h2>

            <p className="mt-6 leading-8 text-slate-400">
              Systems Administrator,
              Software Engineer,
              AI Integration Specialist,
              Network Engineer and
              Computing Teacher dedicated to helping
              organizations embrace modern technology.
            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-xl font-semibold">
              Quick Links
            </h3>

            <ul className="mt-6 space-y-3 text-slate-400">

              <li><a href="#about">About</a></li>

              <li><a href="#experience">Experience</a></li>

              <li><a href="#skills">Skills</a></li>

              <li><a href="#services">Services</a></li>

              <li><a href="#projects">Projects</a></li>

              <li><a href="#contact">Contact</a></li>

            </ul>

          </div>

          {/* Social */}

          <div>

            <h3 className="text-xl font-semibold">
              Connect
            </h3>

            <div className="mt-6 flex gap-5 text-3xl">

              <a href="#">
                <FaGithub />
              </a>

              <a href="#">
                <FaLinkedin />
              </a>

              <a href="#">
                <FaWhatsapp />
              </a>

              <a href="#">
                <FaEnvelope />
              </a>

            </div>

            <p className="mt-8 text-slate-400">
              Accra, Ghana
            </p>

          </div>

        </div>

        <div className="mt-16 border-t border-slate-800 pt-8 text-center text-slate-500">

          © {new Date().getFullYear()} Isaac Castro Kwakye McDuah.
          All Rights Reserved.

        </div>

      </div>
    </footer>
  );
}
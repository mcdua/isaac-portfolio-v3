"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeIn } from "@/lib/animations";
import { TypeAnimation } from "react-type-animation";
import { ArrowRight, Download } from "lucide-react";

import profile from "@/assets/images/isaac.jpg";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <motion.section
       className="relative min-h-screen overflow-hidden bg-slate-950 text-white"
       variants={fadeIn}
       initial="hidden"
       animate="visible"
>

  {/* ================= Background Effects ================= */}

<div className="absolute inset-0 -z-10 overflow-hidden">

  <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl animate-pulse" />

  <div className="absolute -right-20 bottom-0 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-3xl animate-pulse" />

  <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/10 blur-3xl" />

</div>

      <div className="mx-auto grid min-h-screen max-w-7xl grid-cols-1 items-center gap-20 px-6 py-20 lg:grid-cols-2">
        {/* ================= LEFT SIDE ================= */}

        <div>

          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-green-500/30 bg-green-500/10 px-5 py-2">

  <span className="h-3 w-3 rounded-full bg-green-500 animate-pulse"></span>

  <span className="text-sm font-medium text-green-300">
    Available for Consulting & New Opportunities
  </span>

</div>
          <p className="mb-4 text-lg text-blue-400">
            Hello, I'm
          </p>

          <h1 className="text-5xl font-extrabold leading-tight md:text-6xl lg:text-7xl">
            Isaac Castro
            <br />
            Kwakye McDuah
          </h1>

          <TypeAnimation
            sequence={[
              "Systems Administrator",
              2000,
              "Systems Engineer",
              2000,
              "Full Stack Developer",
              2000,
              "Computing Teacher",
              2000,
              "AI Integration Specialist",
              2000,
            ]}
            wrapper="h2"
            speed={40}
            repeat={Infinity}
            className="mt-6 mb-8 text-3xl font-semibold text-blue-400"
          />

          <p className="max-w-xl text-lg leading-8 text-slate-300">
            I help schools and businesses build secure IT infrastructure,
            modern web applications, Microsoft 365 environments,
            networking solutions, AI-powered workflows,
            CCTV systems, and digital transformation strategies.
          </p>

          {/* Buttons */}

          <div className="mt-10 flex flex-wrap gap-4">
            <Button size="lg">
              View Projects
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-slate-950"
            >
              Download CV
              <Download className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* ================= RIGHT SIDE ================= */}

        <div className="flex items-center justify-center pt-10 lg:pt-0">
          <div className="rounded-full border-4 border-blue-500 p-2 shadow-2xl shadow-blue-600/50">
            <Image
              src={profile}
              alt="Isaac Castro Kwakye McDuah"
              width={420}
              height={420}
              priority
              className="rounded-full object-cover"
            />
          </div>
        </div>
      </div>
    </motion.section>
  );
}
"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

import { slideUp } from "@/lib/animations";

type AnimationWrapperProps = {
  children: ReactNode;
};

export default function AnimationWrapper({
  children,
}: AnimationWrapperProps) {
  return (
    <motion.div
      variants={slideUp}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.2,
      }}
    >
      {children}
    </motion.div>
  );
}
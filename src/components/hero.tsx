"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

export function Hero() {
  return (
    <div className="flex flex-col items-center text-center">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-4 py-1.5 text-sm font-medium text-muted-foreground shadow-sm"
      >
        <GraduationCap size={16} />
        Built for students choosing their next college
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
        className="text-4xl font-semibold tracking-tight text-muted-foreground sm:text-5xl lg:text-6xl"
      >
        The right{" "}
        <span className="bg-gradient-to-r from-accent via-accent to-accent bg-clip-text text-transparent">
          college
        </span>{" "}
        . A clearer future.
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className="mt-4 max-w-lg text-lg text-muted-foreground sm:text-xl"
      >
        Search sourced U.S. institution records and ask questions about what the available data can support. Program and admissions coverage is still being built.
      </motion.p>
    </div>
  );
}

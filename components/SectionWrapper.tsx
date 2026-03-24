"use client";

import { motion } from "framer-motion";
import { PropsWithChildren } from "react";

type SectionWrapperProps = PropsWithChildren<{
  id?: string;
  className?: string;
}>;

export default function SectionWrapper({ id, className, children }: SectionWrapperProps) {
  return (
    <motion.section
      id={id}
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {children}
    </motion.section>
  );
}

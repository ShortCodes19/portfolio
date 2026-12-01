"use client";

import { motion, useScroll } from "motion/react";

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      style={{ scaleX: scrollYProgress }}
      className="absolute bottom-0 left-0 right-0 h-1 bg-primary origin-left"
    />
  );
};

export default ScrollProgress;

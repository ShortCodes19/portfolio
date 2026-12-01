"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const Loader = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="loader"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-100 grid place-items-center bg-background"
        >
          <motion.span
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="grid h-20 w-20 place-items-center rounded-full bg-foreground font-serif text-4xl italic text-background"
          >
            h.
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Loader;

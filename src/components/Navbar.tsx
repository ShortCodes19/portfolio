"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import ScrollProgress from "./ScrollProgress";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-background px-4 py-4">
      <div className="flex items-center justify-between">
        {/* logo + name goes here */}
        <a
          href="#hero"
          className="flex items-center gap-2 whitespace-nowrap text-xl font-bold"
        >
          <span className="grid h-8 w-8 place-items-center rounded-full bg-foreground font-serif text-lg italic text-background">
            h.
          </span>
          <span>Hassan Ali</span>
        </a>

        {/* desktop links: hidden on phones */}
        <div className="hidden gap-4 md:flex">
          <a
            href="#projects"
            className="text-muted hover:text-foreground duration-300"
          >
            Projects
          </a>
          <a
            href="#about"
            className="text-muted hover:text-foreground duration-300"
          >
            About
          </a>
          <a
            href="#contact"
            className="text-muted hover:text-foreground duration-300"
          >
            Contact
          </a>
        </div>

        {/* burger button: hidden on desktop */}
        <button
          onClick={() => setOpen(!open)}
          className="relative z-60 md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* full-screen menu */}
      <div
        className={`fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-surface transition-[clip-path] duration-500 md:hidden ${
          open
            ? "[clip-path:circle(150%_at_calc(100%-1.75rem)_2rem)]"
            : "pointer-events-none [clip-path:circle(0px_at_calc(100%-1.75rem)_2rem)]"
        }`}
      >
        <a
          href="#projects"
          onClick={() => setOpen(false)}
          className="text-3xl font-semibold text-muted hover:text-foreground duration-300"
        >
          Projects
        </a>
        <a
          href="#about"
          onClick={() => setOpen(false)}
          className="text-3xl font-semibold text-muted hover:text-foreground duration-300"
        >
          About
        </a>
        <a
          href="#contact"
          onClick={() => setOpen(false)}
          className="text-3xl font-semibold text-muted hover:text-foreground duration-300"
        >
          Contact
        </a>
      </div>

      <ScrollProgress />
    </nav>
  );
};

export default Navbar;

import Marquee from "@/components/Marquee";
import { projects, contact } from "@/constants/data";
import { ExternalLink } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import Navbar from "@/components/Navbar";
import Loader from "@/components/Loader";
import AboutVisual from "@/components/AboutVisual";

const Home = () => {
  return (
    <main>
      <Loader />
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <div className="relative">
        <div className="grid-lines absolute inset-0 pointer-events-none" />

        <section
          className="relative mx-auto max-w-6xl px-6 py-16 min-h-dvh"
          id="hero"
        >
          <FadeIn>
            <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium text-emerald-400 ring-1 ring-inset ring-emerald-600/20 ">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
              </span>
              <p>Available for freelance</p>
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <h1 className="text-4xl md:text-7xl font-semibold mt-2">
              I build fast, clean websites with{" "}
              <span className="text-primary">React.</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="my-4">
              <p className="text-lg font-semibold text-muted">
                Hi, I'm Hassan Ali,
              </p>
              <p className="text-sm text-muted">
                a web developer working with Next.js, TypeScript and
                TailwindCSS.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.45}>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#projects"
                className="bg-primary px-6 py-3 rounded-lg cursor-pointer hover:bg-background hover:ring-1 duration-300 text-center"
              >
                View my work
              </a>

              <a
                href="#contact"
                className="ring-1 px-6 py-3 rounded-lg cursor-pointer hover:bg-primary duration-300 hover:ring-0 text-center"
              >
                Contact me
              </a>
            </div>
          </FadeIn>
        </section>
      </div>

      <Marquee />

      <section className="mx-auto max-w-6xl px-6 py-24" id="projects">
        <FadeIn>
          <h2 className="text-4xl md:text-5xl font-bold">Projects</h2>

          <div className="mt-8 grid auto-rows-fr gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((item) => (
              <div
                key={item.id}
                className="bg-surface p-2 rounded-xl transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/20"
              >
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative mb-2 block aspect-video overflow-hidden rounded-md"
                >
                  <img
                    src={item.preview}
                    alt={item.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <ExternalLink
                      className="h-7 w-7 text-white"
                      aria-hidden="true"
                    />
                  </div>
                </a>

                <p>{item.name}</p>

                <p className="text-sm text-muted">{item.description}</p>

                <div className="mt-2 flex flex-wrap gap-2">
                  {item.tech.map((techItem) => (
                    <span
                      key={techItem}
                      className="rounded-full bg-background px-2.5 py-0.5 text-xs font-medium text-muted"
                    >
                      {techItem}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            {/* Coming soon card */}
            <div className="flex min-h-48 items-center justify-center rounded-xl border border-dashed border-grid p-2 text-center text-muted">
              Next project coming soon
            </div>
          </div>
        </FadeIn>
      </section>

      <section id="about" className="bg-surface">
        <FadeIn>
          <div className="mx-auto max-w-6xl px-6 py-24">
            <div className="grid items-center gap-12 md:grid-cols-2">
              <div>
                {/* <img
                  src="/about-photo.jpg"
                  alt="Hassan Ali"
                  className="aspect-square w-full rounded-2xl object-cover ring-1 ring-grid"
                /> */}
                <AboutVisual />
              </div>
              <div>
                <h2 className="text-4xl font-bold mb-6 md:text-5xl">
                  About me
                </h2>
                <p className="text-muted leading-relaxed">
                  I'm Hassan, a web developer with 4 years of experience. I
                  build fast, clean websites with React, Next.js, TypeScript and
                  Tailwind CSS.
                </p>
                <p className="mt-4 text-muted leading-relaxed">
                  I'm curious by nature, and I like understanding how things
                  work instead of just making them work. Right now I'm focused
                  on building real projects with the React ecosystem and getting
                  better with every one.
                </p>
                <p className="mt-4 text-muted leading-relaxed">
                  I'm open to freelance work, so if you have an idea you want
                  built, let's talk.
                </p>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="mx-auto max-w-6xl px-6 py-24 text-center"
      >
        <FadeIn>
          <h2 className="text-4xl md:text-5xl font-bold">
            Let's work together
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-muted">
            Have an idea or a project in mind? Send me a message and let's talk.
          </p>

          <a
            href={`https://mail.google.com/mail/?view=cm&to=${contact.email}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block rounded-lg bg-primary px-6 py-3 duration-300 hover:bg-background hover:ring-1"
          >
            Send me an email
          </a>

          <div className="mt-6 flex justify-center gap-6 text-muted">
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground duration-300"
            >
              LinkedIn
            </a>
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground duration-300"
            >
              GitHub
            </a>
          </div>
        </FadeIn>
      </section>

      {/* Footer */}
      <footer className="border-t border-grid">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 text-sm text-muted">
          <p>© {new Date().getFullYear()} Hassan Ali</p>
          <a href="#hero" className="hover:text-foreground duration-300">
            Back to top ↑
          </a>
        </div>
      </footer>
    </main>
  );
};

export default Home;

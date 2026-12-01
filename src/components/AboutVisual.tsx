const AboutVisual = () => {
  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-background ring-1 ring-grid">
      {/* grid lines + purple glow */}
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-primary/30 blur-3xl" />

      <div className="relative flex h-full flex-col">
        {/* window bar */}
        <div className="flex items-center gap-2 border-b border-grid px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-muted/40" />
          <span className="h-3 w-3 rounded-full bg-muted/40" />
          <span className="h-3 w-3 rounded-full bg-muted/40" />
          <span className="ml-3 font-mono text-xs text-muted">hassan.tsx</span>
        </div>

        {/* code */}
        <div className="flex flex-1 flex-col justify-center px-5 font-mono text-xs leading-7 text-foreground sm:px-8 sm:text-sm sm:leading-8">
          <p>
            <span className="text-primary">const</span> hassan = {"{"}
          </p>
          <p className="pl-4">
            role: <span className="text-emerald-400">"Web Developer"</span>,
          </p>
          <p className="pl-4">stack: [</p>
          <p className="pl-8">
            <span className="text-emerald-400">"React"</span>,{" "}
            <span className="text-emerald-400">"Next.js"</span>,
          </p>
          <p className="pl-8">
            <span className="text-emerald-400">"TypeScript"</span>,{" "}
            <span className="text-emerald-400">"Tailwind"</span>,
          </p>
          <p className="pl-4">],</p>
          <p className="pl-4">
            available: <span className="text-primary">true</span>,
          </p>
          <p>{"};"}</p>
        </div>

        {/* logo badge */}
        <span className="absolute bottom-4 right-4 grid h-14 w-14 place-items-center rounded-full bg-foreground font-serif text-2xl italic text-background">
          h.
        </span>
      </div>
    </div>
  );
};

export default AboutVisual;

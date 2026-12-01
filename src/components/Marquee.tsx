const items = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind",
  "JavaScript",
  "Node.js",
];

const Marquee = () => {
  return (
    <div className="overflow-hidden border-y border-surface py-4">
      <div className="flex w-max animate-marquee">
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="px-6 text-2xl font-bold text-muted whitespace-nowrap"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Marquee;

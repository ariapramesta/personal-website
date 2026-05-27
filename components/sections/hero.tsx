export default function Hero() {
  const dateStr = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <>
      {/* Masthead */}
      <header className="border-t-4 border-b border-[#1a1a1a] pb-3 mb-1">
        <div className="flex items-baseline justify-between text-[11px] tracking-widest uppercase mb-3 gap-2 flex-wrap">
          <span className="truncate">{dateStr}</span>
          <span className="shrink-0">Vol. I &mdash; No. 1</span>
        </div>
        <h1 className="text-center text-[clamp(3rem,10vw,7rem)] font-black leading-none tracking-tight uppercase">
          Aria Pramesta
        </h1>
        <div className="flex items-center gap-3 mt-3">
          <div className="flex-1 border-t border-[#1a1a1a]" />
          <p className="text-[11px] tracking-[0.25em] uppercase whitespace-nowrap">
            Software Engineer &mdash; Bandung
          </p>
          <div className="flex-1 border-t border-[#1a1a1a]" />
        </div>
      </header>

      {/* Tagline strip */}
      <div className="border-b-2 border-[#1a1a1a] py-1 mb-6 text-center text-[10px] tracking-[0.3em] uppercase">
        Web Development &bull; User Interfaces &bull; Distributed Systems
      </div>

      {/* Three-column layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-0 divide-y md:divide-y-0 md:divide-x divide-[#1a1a1a]">
        <article className="md:pr-5 py-6 md:py-0">
          <h2 className="text-[10px] tracking-[0.25em] uppercase border-b border-[#1a1a1a] pb-1 mb-3">
            Profile
          </h2>
          <p className="text-[0.95rem] leading-relaxed text-justify hyphens-auto">
            A software engineer with a passion for clean interfaces and reliable
            systems. He works at the intersection of design and engineering —
            where clarity of thought meets precision of craft.
          </p>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-justify hyphens-auto">
            Specialising in modern web applications, he places particular care
            on code readability and the quality of the user experience.
          </p>
        </article>

        <article className="hidden md:flex md:px-5 flex-col justify-between">
          <h2 className="text-[10px] tracking-[0.25em] uppercase border-b border-[#1a1a1a] pb-1 mb-3">
            Quote of the Day
          </h2>
          <blockquote className="flex-1 flex items-center">
            <p className="text-[1.45rem] leading-snug font-bold text-center italic">
              &ldquo;Simplicity is the ultimate sophistication.&rdquo;
            </p>
          </blockquote>
          <p className="text-[10px] tracking-widest uppercase text-center mt-4">
            &mdash; Leonardo da Vinci
          </p>
        </article>

        <article className="md:pl-5 py-6 md:py-0">
          <h2 className="text-[10px] tracking-[0.25em] uppercase border-b border-[#1a1a1a] pb-1 mb-3">
            Skills
          </h2>
          <ul className="space-y-2 text-[0.9rem]">
            {[
              ["TypeScript / JavaScript", "███████████░"],
              ["React & Next.js", "███████████░"],
              ["Node.js & REST API", "█████████░░░"],
              ["PostgreSQL / Prisma", "████████░░░░"],
              ["UI / UX Design", "█████░░░░░░░"],
            ].map(([skill, bar]) => (
              <li
                key={skill}
                className="flex items-baseline justify-between gap-2"
              >
                <span className="leading-tight">{skill}</span>
                <span className="text-[0.65rem] tracking-tighter text-[#555] whitespace-nowrap hidden sm:inline">
                  {bar}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-6 border-t border-[#1a1a1a] pt-4 flex gap-4 text-[11px] tracking-widest uppercase">
            <a href="#about" className="hover:underline underline-offset-2">
              About
            </a>
            <a href="#projects" className="hover:underline underline-offset-2">
              Projects
            </a>
            <a href="#contact" className="hover:underline underline-offset-2">
              Contact
            </a>
          </div>
        </article>
      </div>
    </>
  );
}

export default function About() {
  return (
    <>
      {/* Section banner */}
      <div className="border-b border-[#1a1a1a] mb-6">
        <div className="flex items-baseline justify-between mb-1">
          <span className="text-[10px] tracking-[0.3em] uppercase">
            Personal Chronicle
          </span>
          <span className="text-[10px] tracking-widest uppercase text-[#555]">
            Section II
          </span>
        </div>
        <h2 className="text-center text-[clamp(1.6rem,4vw,3rem)] font-black uppercase leading-none tracking-tight pb-2">
          About Me
        </h2>
      </div>

      {/* Three-column: bio / bio / facts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-0 divide-y md:divide-y-0 md:divide-x divide-[#1a1a1a] mb-6">
        <article className="md:pr-5 py-6 md:py-0 space-y-3">
          <h3 className="text-[10px] tracking-[0.25em] uppercase border-b border-[#1a1a1a] pb-1">
            Origins
          </h3>
          <p className="text-[0.95rem] leading-relaxed text-justify hyphens-auto">
            After completing high school in 2023, he turned to the internet
            as his classroom. With no formal computer science background, he
            spent two years teaching himself the fundamentals of web development
            — HTML, CSS, JavaScript, and the ecosystems that surround them.
          </p>
          <p className="text-[0.95rem] leading-relaxed text-justify hyphens-auto">
            Outside of code, he takes an interest in writing, reading, and the quiet satisfaction of making things by hand.
          </p>
        </article>

        <article className="md:px-5 py-8 md:py-0 space-y-3">
          <h3 className="text-[10px] tracking-[0.25em] uppercase border-b border-[#1a1a1a] pb-1">
            Career
          </h3>
          <p className="text-[0.95rem] leading-relaxed text-justify hyphens-auto">
            A fullstack bootcamp in 2025 opened the door to Bobobox, where
            an internship quickly became a full-time role. Self-taught in
            origin, professionally tested in practice.
          </p>
          <p className="text-[0.95rem] leading-relaxed text-justify hyphens-auto">
            He now works across the stack — from API design to user-facing
            interfaces — on products that serve both guests and internal teams
            at one of Indonesia&rsquo;s leading hospitality technology companies.
          </p>
        </article>

        <article className="md:pl-5 py-6 md:py-0">
          <h3 className="text-[10px] tracking-[0.25em] uppercase border-b border-[#1a1a1a] pb-1 mb-3">
            Particulars
          </h3>
          <dl className="space-y-2 text-[0.88rem]">
            {[
              ["Name", "Aria Pramesta"],
              ["Location", "Bandung, Indonesia"],
              ["Education", "High School, Bootcamp"],
              ["Work Exp", "< 1 year"],
              ["Languages", "Indonesian · English"],
              ["Availability", "Currently work for Bobobox"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex gap-2 border-b border-dashed border-[#bbb] pb-1.5"
              >
                <dt className="text-[10px] tracking-widest uppercase text-[#555] w-24 shrink-0 pt-0.5">
                  {label}
                </dt>
                <dd className="leading-tight">{value}</dd>
              </div>
            ))}
          </dl>
        </article>
      </div>

      {/* Timeline */}
      <div className="mb-6">
        <h3 className="text-[10px] tracking-[0.25em] uppercase border-b border-[#1a1a1a] pb-1 mb-4">
          Chronology
        </h3>
        <div className="relative">
          {/* Vertical rule */}
          <div className="hidden md:block absolute left-30 top-0 bottom-0 w-px bg-[#1a1a1a]" />

          <ol className="space-y-0 divide-y divide-dashed divide-[#ccc]">
            {[
              {
                period: "2023",
                title: "High School Graduate",
                desc: "Completed secondary education. First encounters with programming sparked an interest that would define the years to come.",
              },
              {
                period: "2023 – 2025",
                title: "Self-Taught Web Developer",
                desc: "Two years of independent study across web fundamentals, JavaScript, and modern front-end tooling — driven entirely by curiosity and personal projects.",
              },
              {
                period: "2025",
                title: "JavaScript Fullstack Bootcamp",
                desc: "Enrolled in an intensive fullstack bootcamp covering Node.js, Express, React, and relational databases. Consolidated self-taught knowledge into structured engineering practice.",
              },
              {
                period: "Nov 2025 – Feb 2026",
                title: "Frontend Engineer Intern — Bobobox",
                desc: "First professional engagement. Contributed to production interfaces for Bobobox, Indonesia's technology-driven hospitality brand.",
              },
              {
                period: "Apr 2026 – Present",
                title: "Software Engineer, Fullstack — Bobobox",
                desc: "Promoted to a full-time role. Works across the stack on web applications that serve guests and internal operations alike.",
              },
            ].map(({ period, title, desc }) => (
              <li
                key={period}
                className="grid grid-cols-1 md:grid-cols-[7.5rem_1fr] gap-1 md:gap-6 py-3"
              >
                <span className="text-[10px] tracking-widest uppercase text-[#555] md:text-right md:pr-5 pt-0.5 shrink-0">
                  {period}
                </span>
                <div>
                  <p className="text-[0.88rem] font-bold uppercase tracking-wide leading-tight">
                    {title}
                  </p>
                  <p className="hidden md:block text-[0.88rem] leading-relaxed text-[#444] mt-1">
                    {desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Full-width pull quote */}
      <div className="border-t border-b border-[#1a1a1a] py-4 text-center">
        <p className="text-[1.15rem] italic font-bold leading-snug max-w-2xl mx-auto">
          &ldquo;The best code is that which needs no explanation — it speaks
          for itself.&rdquo;
        </p>
      </div>

      {/* Values row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[#1a1a1a] border border-[#1a1a1a] mt-6">
        {[
          { label: "Clarity", desc: "Readable code above all" },
          { label: "Reliability", desc: "Tested and robust systems" },
          { label: "Restraint", desc: "No unnecessary complexity" },
          { label: "Curiosity", desc: "Always learning" },
        ].map(({ label, desc }) => (
          <div key={label} className="px-4 py-4 text-center bg-[#f5f0e8]">
            <p className="text-[0.75rem] tracking-[0.2em] uppercase font-bold">
              {label}
            </p>
            <p className="text-[0.78rem] text-[#555] mt-1 leading-tight">
              {desc}
            </p>
          </div>
        ))}
      </div>
    </>
  );
}

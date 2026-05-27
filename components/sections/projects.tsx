import {
  NewsphotoOne,
  NewsphotoTwo,
  NewsphotoThree,
  NewsphotoFour,
} from "@/components/photos";

type Project = {
  id: number;
  title: string;
  category: string;
  year: string;
  caption: string;
  description: string;
  stack: string;
  status: string;
  photo: () => React.JSX.Element;
};

const projects: Project[] = [
  {
    id: 1,
    title: "Discover More Discover You",
    category: "Web Application",
    year: "2026",
    caption: "Fig. 1 — Campaign landing page, Bobobox headquarters, 2026.",
    description:
      "A campaign website for Bobobox, Indonesia's technology-driven hospitality brand. Built to drive guest acquisition through a focused, conversion-first narrative.",
    stack: "Next.js · TypeScript · Tailwind",
    status: "Live",
    photo: NewsphotoOne,
  },
  {
    id: 2,
    title: "Point Of Sales",
    category: "Finance Tool",
    year: "2025",
    caption: "Fig. 2 — Point of sale terminal, retail floor, 2025.",
    description:
      "A lightweight point-of-sale system built for small retail operations. Handles transactions, inventory tracking, and daily sales reporting through a minimal interface designed for speed at the counter.",
    stack: "Node.js · Express · SQLite",
    status: "Archived",
    photo: NewsphotoTwo,
  },
  {
    id: 3,
    title: "Coming Soon",
    category: "—",
    year: "—",
    caption: "Fig. 3 — The next chapter is being written.",
    description: "Details to be announced. Work is underway.",
    stack: "—",
    status: "Upcoming",
    photo: NewsphotoThree,
  },
  {
    id: 4,
    title: "Coming Soon",
    category: "—",
    year: "—",
    caption: "Fig. 4 — Further dispatches forthcoming.",
    description: "Details to be announced. Work is underway.",
    stack: "—",
    status: "Upcoming",
    photo: NewsphotoFour,
  },
];

export default function Projects() {
  return (
    <>
      {/* Section banner */}
      <div className="border-b border-[#1a1a1a] mb-6">
        <div className="flex items-baseline justify-between mb-1">
          <span className="text-[10px] tracking-[0.3em] uppercase">
            Portfolio &amp; Works
          </span>
          <span className="text-[10px] tracking-widest uppercase text-[#555]">
            Section III
          </span>
        </div>
        <h2 className="text-center text-[clamp(1.6rem,4vw,3rem)] font-black uppercase leading-none tracking-tight pb-2">
          Selected Projects
        </h2>
      </div>

      {/* Project listings */}
      <div className="divide-y divide-[#1a1a1a]">
        {projects.map((project, i) => {
          const Photo = project.photo;
          const photoLeft = i % 2 === 0;

          return (
            <article
              key={project.id}
              className={`grid grid-cols-1 md:grid-cols-2 gap-0 divide-y md:divide-y-0 md:divide-x divide-[#1a1a1a] py-8 md:py-5 ${
                i === 0 ? "pt-0" : ""
              }`}
            >
              {/* Photo block */}
              <div
                className={`pb-4 md:pb-0 flex flex-col gap-1 ${
                  photoLeft ? "md:pr-5 md:order-first" : "md:pl-5 md:order-last"
                }`}
              >
                <div
                  className="border border-[#1a1a1a] overflow-hidden"
                  style={{ aspectRatio: "4/3" }}
                >
                  <Photo />
                </div>
                <p className="text-[10px] italic text-[#555] leading-snug pt-0.5">
                  {project.caption}
                </p>
              </div>

              {/* Text block */}
              <div
                className={`pt-4 md:pt-0 flex flex-col justify-between ${
                  photoLeft ? "md:pl-5" : "md:pr-5"
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between mb-1">
                    <span className="text-[10px] tracking-[0.25em] uppercase text-[#555]">
                      {project.category}
                    </span>
                    <span className="text-[10px] tracking-widest uppercase text-[#555]">
                      {project.year}
                    </span>
                  </div>
                  <h3 className="text-[clamp(1.4rem,3vw,2rem)] font-black uppercase leading-none tracking-tight mb-3">
                    {project.title}
                  </h3>
                  <p className="text-[0.95rem] leading-relaxed text-justify hyphens-auto">
                    {project.description}
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <span
                    className={`text-[10px] tracking-widest uppercase border px-2 py-0.5 ${
                      project.status === "Live"
                        ? "border-[#1a1a1a] text-[#1a1a1a]"
                        : project.status === "Upcoming"
                          ? "border-dashed border-[#888] text-[#888] italic"
                          : "border-[#aaa] text-[#aaa]"
                    }`}
                  >
                    {project.status}
                  </span>
                  <span className="text-[10px] tracking-wider text-[#555]">
                    {project.stack}
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Bottom note */}
      <div className="mt-6 border-t border-dashed border-[#bbb] pt-3 text-center">
        <p className="text-[10px] tracking-[0.25em] uppercase text-[#555]">
          Nothing here is accidental
        </p>
      </div>
    </>
  );
}

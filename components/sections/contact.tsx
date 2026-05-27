const contacts = [
  {
    label: "GitHub",
    handle: "@ariapramesta",
    description:
      "Source code, open-source contributions, and personal experiments. The full breadth of the work lives here.",
    href: "https://github.com/ariapramesta",
    note: "Public repositories",
  },
  {
    label: "LinkedIn",
    handle: "Aria Pramesta",
    description:
      "Professional history, endorsements, and career milestones. For formal enquiries and recruitment correspondence.",
    href: "https://id.linkedin.com/in/aria-pramesta-326ba1365",
    note: "Professional network",
  },
];

export default function Contact() {
  return (
    <>
      {/* Section banner */}
      <div className="border-b border-[#1a1a1a] mb-6">
        <div className="flex items-baseline justify-between mb-1">
          <span className="text-[10px] tracking-[0.3em] uppercase">
            Correspondence
          </span>
          <span className="text-[10px] tracking-widest uppercase text-[#555]">
            Section IV
          </span>
        </div>
        <h2 className="text-center text-[clamp(1.6rem,4vw,3rem)] font-black uppercase leading-none tracking-tight pb-2">
          Contact
        </h2>
      </div>

      {/* Intro line */}
      <p className="text-[0.95rem] leading-relaxed text-center max-w-xl mx-auto mb-8 text-[#444]">
        Enquiries, collaborations, and civil correspondence are welcomed through
        the channels listed below.
      </p>

      {/* Two contact cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-0 divide-y md:divide-y-0 md:divide-x divide-[#1a1a1a] border border-[#1a1a1a]">
        {contacts.map(({ label, handle, description, href, note }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group block px-6 py-7 hover:bg-[#1a1a1a] transition-colors duration-200"
          >
            <div className="flex items-baseline justify-between mb-3">
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#555] group-hover:text-[#aaa]">
                {note}
              </span>
              <span className="text-[10px] tracking-widest uppercase text-[#555] group-hover:text-[#aaa]">
                ↗
              </span>
            </div>
            <p className="text-[clamp(1.6rem,3.5vw,2.4rem)] font-black uppercase leading-none tracking-tight group-hover:text-[#f5f0e8]">
              {label}
            </p>
            <p className="text-[0.8rem] tracking-wider text-[#555] mt-1 mb-4 group-hover:text-[#aaa]">
              {handle}
            </p>
            <p className="text-[0.9rem] leading-relaxed text-[#444] group-hover:text-[#ccc] border-t border-dashed border-[#bbb] group-hover:border-[#555] pt-3">
              {description}
            </p>
          </a>
        ))}
      </div>
    </>
  );
}

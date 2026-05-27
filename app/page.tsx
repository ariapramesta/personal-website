import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Projects from "@/components/sections/projects";
import Contact from "@/components/sections/contact";

function Fold() {
  return (
    <div className="my-8 flex flex-col gap-0.5">
      <div className="border-t-4 border-[#1a1a1a]" />
      <div className="border-t border-[#1a1a1a]" />
    </div>
  );
}

export default function Home() {
  return (
    <main className="bg-[#f5f0e8] min-h-screen font-serif text-[#1a1a1a]">
      <div className="max-w-5xl mx-auto px-6 py-10 md:border-x border-[#c8bfa8]">
        <Hero />

        <Fold />
        <div id="about">
          <About />
        </div>

        <Fold />
        <div id="projects">
          <Projects />
        </div>

        <Fold />
        <div id="contact">
          <Contact />
        </div>

        <div className="mt-8 border-t-2 border-[#1a1a1a] pt-2 flex justify-between text-[10px] tracking-widest uppercase text-[#555]">
          <span>&copy; {new Date().getFullYear()} Aria Pramesta</span>
          <span>Personal Edition &mdash; Bandung</span>
        </div>
      </div>
    </main>
  );
}

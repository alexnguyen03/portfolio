import ConstellationCanvas from "@/components/ConstellationCanvas";
import SectionHeading from "@/components/SectionHeading";

export default function SectionIntro() {
  return (
    <section id="intro" className="relative overflow-hidden px-5 pt-10 pb-16 md:px-[72px] md:pt-16 md:pb-20">
      <ConstellationCanvas />

      {/* Decorative rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-1/2 -translate-y-1/2 w-[60%] aspect-square"
      >
        <svg viewBox="0 0 560 560" fill="none">
          <circle cx="280" cy="280" r="270" stroke="rgba(16,145,83,0.04)" strokeWidth="1" />
          <circle cx="280" cy="280" r="200" stroke="rgba(16,145,83,0.04)" strokeWidth="1" />
          <circle cx="280" cy="280" r="130" stroke="rgba(16,145,83,0.04)" strokeWidth="1" />
          <circle cx="280" cy="280" r="60" stroke="rgba(16,145,83,0.05)" strokeWidth="1" />
          <line x1="10" y1="280" x2="550" y2="280" stroke="rgba(16,145,83,0.03)" strokeWidth="1" />
          <line x1="280" y1="10" x2="280" y2="550" stroke="rgba(16,145,83,0.03)" strokeWidth="1" />
        </svg>
      </div>

      <div className="relative z-10">
        <SectionHeading line1="FULL-STACK" line2="ENGINEER" />

        <p className="mb-11 max-w-[56ch] text-[15px] leading-[1.8] text-(--muted)">
          Full-stack Software Engineer with experience building and delivering
          enterprise applications from backend services to modern web frontends.
          Passionate about designing scalable systems, solving complex business
          problems, and delivering maintainable software throughout the entire
          product lifecycle.
        </p>

        {/* Stats */}
        <div className="mb-11 flex gap-2">
          {[
            { n: "2+", l: "Years of\nExperience" },
            { n: "5", l: "Enterprise\nProjects" },
            { n: "1", l: "Outstanding\nAward" },
          ].map(({ n, l }) => (
            <div key={n} className="stat-shimmer flex flex-1 flex-col gap-2 rounded-(--r) bg-(--card) px-5 py-4">
              <span className="block text-[clamp(32px,3.5vw,100px)] font-black leading-none tracking-[-0.04em] tabular-nums text-(--text)">
                {n}
              </span>
              <span className="block whitespace-pre-line text-[9px] font-bold uppercase leading-normal tracking-[0.16em] text-(--muted)">
                {l}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

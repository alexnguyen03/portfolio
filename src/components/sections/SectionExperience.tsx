import SectionHeading from "@/components/SectionHeading";

export default function SectionExperience() {
  return (
    <section id="experience" className="relative overflow-hidden px-5 pt-10 pb-16 md:px-18 md:pt-16 md:pb-20">
      <div className="relative z-10">
        <SectionHeading line1="2 YEARS OF" line2="EXPERIENCE" />
        <div className="flex flex-col">

          <div className="reveal rd1 grid grid-cols-1 md:grid-cols-[290px_1fr] items-start gap-4 py-7">
            <div>
              <p className="mb-1 text-[13px] font-bold text-(--text)">Trung Son Alpha</p>
              <p className="font-mono-code mb-1.5 text-[11px] tabular-nums text-(--muted)">2024 – Present</p>
              <div className="inline-flex items-center gap-1.25 rounded-(--r) bg-(--primary)/10 p-2 text-[10px] font-bold uppercase tracking-[0.08em] text-(--primary)">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M5 1l1.12 2.27 2.5.36-1.81 1.76.43 2.49L5 6.77 2.76 7.88l.43-2.49L1.38 3.63l2.5-.36L5 1z" fill="currentColor" />
                </svg>
                Outstanding Performance · Dec 2025
              </div>
            </div>
            <div>
              <h3 className="mb-2 text-[15px] font-bold text-(--text)">Full-stack Software Engineer</h3>
              <p className="max-w-[56ch] text-[13.5px] leading-[1.7] text-(--muted)">
                Built and delivered five enterprise applications — Budget Control, Order Management System,
                Payment Gateway, Product Scanner, and POS System. Own the full delivery cycle from
                architecture to production deployment across .NET/Blazor and Java/Quarkus stacks with
                Docker-based infrastructure.
              </p>
            </div>
          </div>

          <div className="h-px bg-white/4" />

          <div className="reveal rd2 grid grid-cols-1 md:grid-cols-[290px_1fr] items-start gap-4 py-7">
            <div>
              <p className="mb-1 text-[13px] font-bold text-(--text)">FPT Polytechnic<br />Can Tho</p>
              <p className="font-mono-code text-[11px] tabular-nums text-(--muted)">2021 – 2024</p>
            </div>
            <div>
              <h3 className="mb-2 text-[15px] font-bold text-(--text)">Software Development</h3>
              <p className="max-w-[56ch] text-[13.5px] leading-[1.7] text-(--muted)">
                Bachelor&apos;s degree in Software Development. Built foundational knowledge across
                full-stack development, databases, algorithms, and software engineering practices.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

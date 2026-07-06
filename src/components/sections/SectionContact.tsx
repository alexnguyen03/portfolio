import SectionHeading from "@/components/SectionHeading";

export default function SectionContact() {
  return (
    <section id="contact" className="relative overflow-hidden px-5 pt-10 pb-16 md:px-18 md:pt-16 md:pb-20">
      <div className="relative z-10">
        <SectionHeading line1="LET'S BUILD" line2="TOGETHER." />
        <p className="reveal rd1 mb-8 max-w-[48ch] text-[15px] leading-[1.75] text-(--muted)">
          Open to new opportunities, collaborations, and interesting conversations.
          I respond to most emails within 24 hours.
        </p>
        <div className="reveal rd2 flex flex-wrap gap-2.5">
          <a
            href="mailto:nguyenhoainam121n@gmail.com"
            className="inline-flex items-center rounded-(--r) bg-(--primary) px-5.5 py-3 text-[12px] font-bold uppercase tracking-[0.09em] text-white no-underline transition-all duration-150 hover:-translate-y-px hover:bg-(--prim-h)"
          >
            Send an Email
          </a>
          <a
            href="/CV-NGUYEN_HOAI_NAM.pdf"
            download
            className="inline-flex items-center rounded-(--r) bg-(--card) px-5.5 py-3 text-[12px] font-bold uppercase tracking-[0.09em] text-(--muted) no-underline shadow-[0_0_0_1px_rgba(255,255,255,0.06)] transition-colors duration-200 hover:bg-(--raised) hover:text-(--text)"
          >
            Download CV
          </a>
        </div>
      </div>
    </section>
  );
}

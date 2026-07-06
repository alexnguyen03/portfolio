export default function SectionHeading({ line1, line2 }: { line1: string; line2: string }) {
  return (
    <div className="mb-11 select-none">
      <span className="block st1 text-[clamp(48px,7vw,100px)] font-black leading-[0.87] tracking-[-0.04em]">{line1}</span>
      <span className="block st2 text-[clamp(48px,7vw,150px)] font-black leading-[0.87] tracking-[-0.04em] ">{line2}</span>
    </div>
  );
}

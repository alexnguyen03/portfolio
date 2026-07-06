"use client";

import Image from "next/image";

export default function ProfileCard() {
  return (
    <div className="relative w-full overflow-hidden rounded-(--r) shadow-lg">
      {/* Avatar */}
      <div className="relative aspect-4/5 w-full overflow-hidden md:aspect-3/4">
        <Image
          src="/avt.jpg"
          alt="Hoai Nam"
          fill
          className="object-cover object-top"
          priority
        />
        {/* Name overlay — bottom of avatar, overlaps upward */}
        <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-6/12 text-center rounded-lg bg-(--card)/60 px-2 pt-5 backdrop-blur-sm">
          {/* Row 1: name left, socials right */}
          <p className="text-[18px] font-extrabold text-(--text)">
            Software Engineer
          </p>
        </div>
        <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 w-11/12 rounded-lg bg-(--card)/60 px-4.5 pt-3.5 pb-10 backdrop-blur-sm shadow-2xl">
          {/* Row 1: name left, socials right */}
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-[18px] font-extrabold leading-none tracking-[-0.02em] text-(--text)">
                Hoai Nam
              </h2>
              <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.08em] text-(--primary)">
                Alex Nguyen
              </p>
            </div>
            <div className="flex gap-1">
              <SocialLink href="https://github.com/alexnguyen03" label="GitHub">
                <svg width="16" height="16" viewBox="0 0 16 16">
                  <path d="M8 1C4.134 1 1 4.134 1 8c0 3.09 2.002 5.713 4.78 6.637.35.064.477-.152.477-.337 0-.167-.006-.609-.01-1.196-1.947.424-2.358-.94-2.358-.94-.318-.809-.777-1.024-.777-1.024-.635-.434.048-.425.048-.425.702.049 1.072.72 1.072.72.624 1.069 1.638.76 2.037.582.063-.453.244-.76.444-.936-1.554-.177-3.188-.778-3.188-3.459 0-.764.272-1.388.72-1.878-.072-.177-.312-.888.069-1.852 0 0 .587-.188 1.924.716A6.7 6.7 0 018 5.116a6.7 6.7 0 011.755.236c1.336-.904 1.922-.716 1.922-.716.382.964.142 1.675.07 1.852.449.49.719 1.114.719 1.878 0 2.689-1.636 3.28-3.196 3.453.252.217.476.644.476 1.298 0 .937-.009 1.691-.009 1.921 0 .187.126.405.48.336C12.999 13.71 15 11.088 15 8c0-3.866-3.134-7-7-7z" fill="currentColor" />
                </svg>
              </SocialLink>
              <SocialLink href="https://linkedin.com/in/nam-nguyen-219490269" label="LinkedIn">
                <svg width="16" height="16" viewBox="0 0 16 16">
                  <path d="M13.333 1H2.667C1.747 1 1 1.747 1 2.667v10.666C1 14.253 1.747 15 2.667 15h10.666C14.253 15 15 14.253 15 13.333V2.667C15 1.747 14.253 1 13.333 1zM5.333 12.333H3v-5.5h2.333v5.5zM4.167 5.75a1.167 1.167 0 110-2.333 1.167 1.167 0 010 2.333zM13 12.333h-2.333V9.5c0-.917-.75-1.667-1.667-1.667-.916 0-1.667.75-1.667 1.667v2.833H5V6.833h2.333v.917C7.667 7.25 8.5 6.833 9.333 6.833 11.333 6.833 13 8.5 13 10.5v1.833z" fill="currentColor" />
                </svg>
              </SocialLink>
              <SocialLink href="mailto:nguyenhoainam121n@gmail.com" label="Email">
                <svg width="16" height="16" viewBox="0 0 16 16">
                  <path d="M2 4a1 1 0 011-1h10a1 1 0 011 1v8a1 1 0 01-1 1H3a1 1 0 01-1-1V4z" stroke="currentColor" strokeWidth="1.25" fill="none" />
                  <path d="M2 4l6 5 6-5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" fill="none" />
                </svg>
              </SocialLink>
              <SocialLink href="https://www.facebook.com/nguyen.hoai.nam.143723" label="Facebook">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M15 8a7 7 0 10-8.094 6.915V10.18H5.13V8h1.776V6.458c0-1.754 1.045-2.724 2.644-2.724.766 0 1.567.137 1.567.137v1.723h-.882c-.87 0-1.14.54-1.14 1.093V8h1.941l-.31 2.18H9.095v4.735A7.001 7.001 0 0015 8z" />
                </svg>
              </SocialLink>
            </div>
          </div>

          {/* Row 2: description */}
          <div className="mt-3 border-t border-white/10 pt-3">
            <p className="text-[16px] text-center text-shadow-2xs font-medium leading-[1.6] text-(--primary)">
              Full-stack Software Engineer.
              <br />
              Building enterprise systems from backend to polished UIs.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SocialLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      aria-label={label}
      target={href.startsWith("mailto") ? undefined : "_blank"}
      rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
      className="flex h-8 w-8 items-center justify-center rounded-(--r) text-(--muted) transition-colors duration-200 hover:bg-(--primary) hover:text-white"
    >
      {children}
    </a>
  );
}

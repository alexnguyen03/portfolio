import NoiseLayer from "@/components/NoiseLayer";
import ProfileCard from "@/components/ProfileCard";
import SettingsGroup from "@/components/SettingsGroup";
import ScrollReveal from "@/components/ScrollReveal";
import SectionIntro from "@/components/sections/SectionIntro";
import SectionStack from "@/components/sections/SectionStack";
import SectionWork from "@/components/sections/SectionWork";
import SectionExperience from "@/components/sections/SectionExperience";
import SectionContact from "@/components/sections/SectionContact";

export default function Home() {
  return (
    <>
      <NoiseLayer />
      <ScrollReveal />

      <div className="relative z-10 mx-auto max-w-7xl md:grid md:grid-cols-[var(--sidebar)_1fr] md:items-start">
        <aside className="p-5 pb-4 md:sticky md:top-0 md:flex md:h-screen md:flex-col md:justify-center md:self-start">
          <ProfileCard />
          <SettingsGroup />
        </aside>

        <main>
          <SectionIntro />
          <SectionStack />
          <SectionWork />
          <SectionExperience />
          <SectionContact />
        </main>
      </div>
    </>
  );
}

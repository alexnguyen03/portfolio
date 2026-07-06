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

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-[var(--sidebar)_1fr] items-start">
        <aside className="sticky top-0 flex h-screen flex-col justify-center self-start p-5 pb-4">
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

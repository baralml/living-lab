import HeroSection from "@/components/sections/HeroSection";
import PulseSection from "@/components/sections/PulseSection";
import LabSection from "@/components/sections/LabSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import InsightsSection from "@/components/sections/InsightsSection";
import StoreSection from "@/components/sections/StoreSection";

export default function Home() {
  return (
    <div className="flex flex-col gap-24 pb-24">
      <HeroSection />
      <LabSection />
      <PulseSection />
      <ExperienceSection />
      <StoreSection />
      <InsightsSection />
    </div>
  );
}

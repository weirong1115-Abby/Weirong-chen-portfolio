import { CaseStudies } from "@/components/CaseStudies";
import { Footer } from "@/components/Footer";
import { HeroDesk } from "@/components/HeroDesk";
import { ScrollPlantWithContainer } from "@/components/ScrollPlant";

export default function Home() {
  return (
    <ScrollPlantWithContainer>
      <main>
        <HeroDesk />
        <CaseStudies />
        <Footer />
      </main>
    </ScrollPlantWithContainer>
  );
}

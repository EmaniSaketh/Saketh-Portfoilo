import { AboutFilm } from "@/components/films/about";
import { ContactFilm } from "@/components/films/contact";
import { FilmHeader } from "@/components/films/header";
import { ServicesSection } from "@/components/films/services";
import { StartBrief } from "@/components/films/start-brief";
import { TitleScreen } from "@/components/films/title-screen";
import { ToolsSection } from "@/components/films/tools";
import { WorkGrid } from "@/components/films/work";

export default function HomePage() {
  return (
    <>
      <FilmHeader />
      <main id="main" className="flex-1">
        <TitleScreen />
        <AboutFilm />
        <WorkGrid />
        <ServicesSection />
        <ToolsSection />
        <StartBrief />
        <ContactFilm />
      </main>
    </>
  );
}

import { Hero } from "../components/Hero";
import { SiteFooter } from "../components/SiteFooter";
import { SpaceStory } from "../components/SpaceStory";
import { TablePass } from "../components/TablePass";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <TablePass />
      <SpaceStory />
      <SiteFooter />
    </main>
  );
}

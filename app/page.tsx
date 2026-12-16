import { EditorialHero } from "@/components/EditorialHero";
import { OverviewSection } from "@/components/OverviewSection";

export default function Home() {
  return (
    <main className="w-full flex-1">
      <EditorialHero />
      <OverviewSection />
    </main>
  );
}

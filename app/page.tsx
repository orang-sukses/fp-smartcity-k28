import { EditorialHero } from "@/components/EditorialHero";
import { OverviewSection } from "@/components/OverviewSection";

export default function Home() {
  return (
    <>
      <EditorialHero />
      <main className="mx-auto w-full max-w-[1280px] flex-1 px-6 py-14 sm:px-8 sm:py-16">
        <OverviewSection />
      </main>
    </>
  );
}

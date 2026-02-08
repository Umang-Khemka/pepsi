import Hero from "@/components/Hero";
import FeatureCards from "@/components/FeatureCards";

export default function Home() {
  return (
    <main className="w-full relative">
      <Hero />
      <div className="min-h-screen bg-black relative z-10">
        <FeatureCards />
      </div>
    </main>
  );
}

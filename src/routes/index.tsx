import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Brief } from "@/components/site/Brief";
import { Work } from "@/components/site/CaseFiles";
import { HowIBuild } from "@/components/site/HowIBuild";
import { Toolkit } from "@/components/site/Toolkit";
import { TrackRecord } from "@/components/site/TrackRecord";
import { AfterHours } from "@/components/site/AfterHours";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { MotionProvider } from "@/lib/motion";
import { Runner } from "@/components/site/Runner";
import { MotionToggle } from "@/components/site/MotionToggle";
import { Assistant } from "@/components/site/Assistant";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Harshitha Seetharaman — MS Computer Science, Northeastern",
      },
      {
        name: "description",
        content:
          "Portfolio of Harshitha Seetharaman — MS Computer Science student at Northeastern University working across data systems, databases and applied machine learning.",
      },
      {
        property: "og:title",
        content: "Harshitha Seetharaman — MS Computer Science, Northeastern",
      },
      {
        property: "og:description",
        content:
          "Selected work, background and interests across data, technology and business.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <MotionProvider>
      <div className="min-h-screen bg-ink text-ivory">
        <Nav />
        <main>
          <Hero />
          <Work />
          <HowIBuild />
          <Toolkit />
          <TrackRecord />
          <Brief />
          <AfterHours />
          <Contact />
        </main>
        <Footer />
        <Runner />
        <MotionToggle />
        <Assistant />
      </div>
    </MotionProvider>
  );
}

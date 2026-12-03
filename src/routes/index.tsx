import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/config/seo";
import { MotionProvider } from "@/lib/motion";
import { WorkProvider } from "@/lib/query";
import { CornerDock, Footer, Nav } from "@/components/layout";
import {
  AmbientOrbs,
  CustomCursor,
  EmojiBurstLayer,
  GrainOverlay,
  ScrollProgress,
} from "@/components/effects";
import {
  About,
  AfterHours,
  Contact,
  Hero,
  Process,
  SignalBands,
  Timeline,
  Toolkit,
  Work,
} from "@/components/sections";
import { AssistantLauncher } from "@/components/features/assistant";
import { IntroProvider, IntroReel } from "@/components/features/intro";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: seo.title },
      { name: "description", content: seo.description },
      { property: "og:title", content: seo.title },
      { property: "og:description", content: seo.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <MotionProvider>
      <IntroProvider>
        <EmojiBurstLayer>
          <WorkProvider>
            <IntroReel />
            <AmbientOrbs />
            <ScrollProgress />
            <Nav />
            <main className="relative z-10 min-h-screen text-bone">
              <Hero />
              <SignalBands />
              <Work />
              <Process />
              <Toolkit />
              <Timeline />
              <About />
              <AfterHours />
              <Contact />
            </main>
            <Footer />
            <CornerDock />
            <AssistantLauncher />
            <CustomCursor />
            <GrainOverlay />
          </WorkProvider>
        </EmojiBurstLayer>
      </IntroProvider>
    </MotionProvider>
  );
}

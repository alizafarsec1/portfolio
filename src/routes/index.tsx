import { useCallback, useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { profile } from "@/data/content";
import { ScrollTrigger, setupGsap } from "@/lib/gsap";
import { getLenis } from "@/lib/smooth-scroll";
import { HeroScene } from "@/components/site/HeroScene";
import { Preloader } from "@/components/site/Preloader";
import { About, CaseStudies, Closing, Credentials, Experience, Numbers, Process, ResumeDownload, Skills } from "@/components/site/Sections";
import { SiteNav } from "@/components/site/SiteNav";
import { SmoothScroll } from "@/components/site/SmoothScroll";

const title = `${profile.name} — ${profile.role}`;
const description = profile.lede;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
    ],
  }),
  component: Index,
});

function Index() {
  const [ready, setReady] = useState(false);
  const onDone = useCallback(() => setReady(true), []);

  // Hold the page still while the opening screen counts up.
  useEffect(() => {
    const lenis = getLenis();
    if (ready) {
      document.documentElement.classList.remove("is-locked");
      lenis?.start();
      setupGsap();
      ScrollTrigger.refresh();
      const hash = window.location.hash;
      if (hash.length > 1) {
        const el = document.getElementById(hash.slice(1));
        // A link opened in a new tab must jump to its section, not play through
        // the entire opening story while a smooth scroller catches up.
        if (el) {
          if (lenis) lenis.scrollTo(hash === "#top" ? 0 : el, { immediate: true });
          else if (hash === "#top") window.scrollTo({ top: 0, behavior: "instant" });
          else el.scrollIntoView({ behavior: "instant" });
        }
      }
    } else {
      document.documentElement.classList.add("is-locked");
      lenis?.stop();
    }
    return () => document.documentElement.classList.remove("is-locked");
  }, [ready]);

  return (
    <div className="site">
      <SmoothScroll />
      <Preloader onDone={onDone} />
      <SiteNav />
      <main>
        <HeroScene ready={ready} />
        <Credentials />
        <About />
        <CaseStudies />
        <Numbers />
        <Skills />
        <Process />
        <Experience />
        <ResumeDownload />
      </main>
      <Closing />
    </div>
  );
}

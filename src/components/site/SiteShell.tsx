import type { ReactNode } from "react";

import { MotionProvider } from "@/components/motion/MotionProvider";
import { RouteTransitionProvider } from "@/components/motion/RouteTransitionProvider";
import { Preloader } from "@/components/motion/Preloader";
import { ContentsMenu } from "@/components/site/ContentsMenu";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SectionNavigation } from "@/components/site/SectionNavigation";
import { SiteFooter } from "@/components/site/SiteFooter";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <MotionProvider>
      <RouteTransitionProvider>
        <div className="site-shell">
          <Preloader />
          <SiteHeader />
          <ContentsMenu />

          <main id="main-content" tabIndex={-1}>
            {children}
          </main>

          <SectionNavigation />
          <SiteFooter />
        </div>
      </RouteTransitionProvider>
    </MotionProvider>
  );
}

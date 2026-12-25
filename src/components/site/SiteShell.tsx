import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import Noise from "@/components/effects/Noise";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="site-shell">
      <Noise fixed opacity={0.028} size={0.8} fps={0} contrast={0.12} blendMode="multiply" zIndex={2} />
      <SiteHeader />
      {children}
      <SiteFooter />
    </div>
  );
}

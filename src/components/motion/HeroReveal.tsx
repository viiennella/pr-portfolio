import type { ReactNode } from "react";
import { EditorialReveal } from "@/components/motion/EditorialReveal";

export function HeroReveal({ children }: { children: ReactNode }) {
  return <EditorialReveal immediate>{children}</EditorialReveal>;
}

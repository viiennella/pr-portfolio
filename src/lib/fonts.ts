import localFont from "next/font/local";
import { Bodoni_Moda } from "next/font/google";

export const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
  fallback: ["Didot", "Georgia", "serif"],
});

export const blackletter = localFont({
  src: "../app/fonts/UnifrakturCook-Bold.ttf",
  variable: "--font-blackletter",
  display: "swap",
  weight: "700",
  fallback: ["Georgia", "serif"],
});

export const newsreader = localFont({
  src: "../app/fonts/Newsreader-VariableFont_opsz,wght.ttf",
  variable: "--font-editorial",
  display: "swap",
  weight: "200 800",
  fallback: ["Georgia", "serif"],
});

export const dmSans = localFont({
  src: "../app/fonts/DMSans-VariableFont_opsz,wght.ttf",
  variable: "--font-grotesk",
  display: "swap",
  weight: "100 1000",
  fallback: ["Arial", "sans-serif"],
});
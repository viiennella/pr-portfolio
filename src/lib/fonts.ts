import localFont from "next/font/local";
import { Bodoni_Moda } from "next/font/google";

export const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
  display: "swap",
  fallback: ["Didot", "Bodoni MT", "Georgia", "serif"],
});

export const blackletter = localFont({
  src: "../app/fonts/UnifrakturCook-Bold.ttf",
  variable: "--font-unifraktur",
  display: "swap",
  weight: "700",
  fallback: ["Georgia", "serif"],
});

export const newsreader = localFont({
  src: "../app/fonts/Newsreader-VariableFont_opsz,wght.ttf",
  variable: "--font-newsreader",
  display: "swap",
  weight: "200 800",
  fallback: ["Georgia", "serif"],
});

export const dmSans = localFont({
  src: "../app/fonts/DMSans-VariableFont_opsz,wght.ttf",
  variable: "--font-dm-sans",
  display: "swap",
  weight: "100 1000",
  fallback: ["system-ui", "-apple-system", "Arial", "sans-serif"],
});
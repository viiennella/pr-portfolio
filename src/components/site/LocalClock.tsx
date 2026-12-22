"use client";
import { useEffect, useState } from "react";
function getSriLankaTime() {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Colombo",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(new Date());
}
export function LocalClock() {
  const [time, setTime] = useState("--:--");
  useEffect(() => {
    const update = () => setTime(getSriLankaTime());
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);
  return <time aria-label={`Local time in Sri Lanka: ${time}`}>{time} LK</time>;
}

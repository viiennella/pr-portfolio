"use client";

import { useEffect, useState } from "react";

export function ColomboClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-LK", {
      timeZone: "Asia/Colombo",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const update = () => setTime(formatter.format(new Date()));
    update();
    const interval = window.setInterval(update, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <time className="local-clock" aria-label={time ? `Current time in Colombo, Sri Lanka: ${time}` : "Colombo local time"}>
      {time || "--:--"}
    </time>
  );
}

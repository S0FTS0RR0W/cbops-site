"use client";

import { useEffect, useState } from "react";
import BlinkCursor from "@/components/blink-cursor";
import HomeCards from "@/components/home-cards";

const selfHatredTypedText =
  "Surprisingly good at building things, remarkably bad at being a person.";

const typingSpeed = 50; // adjust as needed. or... dont.

export default function Home() {
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    let currentIndex = 0;

    const typingTimer = window.setInterval(() => {
      currentIndex += 1;
      setTypedText(selfHatredTypedText.slice(0, currentIndex));

      if (currentIndex >= selfHatredTypedText.length) {
        window.clearInterval(typingTimer);
      }
    }, typingSpeed);

    return () => window.clearInterval(typingTimer);
  }, []);

  return (
    <div className="flex flex-1 flex-col items-center justify-between gap-12 px-6 py-16 sm:px-12 lg:px-24">
      <h1 className="text-3xl font-bold sm:text-4xl">
        cbops.cloud
        <BlinkCursor />
      </h1>
      <p className="max-w-2xl text-center text-lg text-muted-foreground sm:text-xl">
        {typedText}
      </p>
      <div className="flex flex-col items-center justify-center">
        <HomeCards />
      </div>
    </div>
  );
}

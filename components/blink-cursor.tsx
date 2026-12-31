"use client";

// Blinking cursor animation for the home page.

import type React from "react";
import { useEffect, useState } from "react";

const BlinkCursor: React.FC = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible((prev) => !prev);
    }, 500); // Toggle visibility every 500ms

    return () => clearInterval(interval); // Cleanup on unmount
  }, []);

  // Render the cursor with a fade in/out effect.
  return (
    <span
      aria-hidden="true"
      style={{
        opacity: visible ? 1 : 0,
        transition: "opacity 500ms ease-in-out",
        fontWeight: "bold",
        fontSize: "1.5rem",
      }}
    >
      |
    </span>
  );
};

export default BlinkCursor;

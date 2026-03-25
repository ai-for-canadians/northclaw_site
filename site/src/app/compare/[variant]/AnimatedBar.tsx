"use client";

import { useState, useEffect } from "react";

export function AnimatedBar({
  value,
  max,
  color,
  highlight,
}: {
  value: number;
  max: number;
  color: string;
  highlight: boolean;
}) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    // Small delay so the browser paints the 0-width bar first, then animates.
    const id = requestAnimationFrame(() => {
      setWidth((value / max) * 100);
    });
    return () => cancelAnimationFrame(id);
  }, [value, max]);

  return (
    <div
      className="absolute inset-y-0 left-0 rounded-full transition-all duration-700 ease-out"
      style={{
        width: `${width}%`,
        backgroundColor: color,
        opacity: highlight ? 1 : 0.55,
      }}
    />
  );
}

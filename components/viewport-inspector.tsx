"use client";

import { useEffect, useRef, useState } from "react";

export function ViewportInspector() {
  const sampleRef = useRef<HTMLParagraphElement>(null);
  const [width, setWidth] = useState(0);
  const [fontSize, setFontSize] = useState("");

  useEffect(() => {
    function update() {
      setWidth(window.innerWidth);
      if (sampleRef.current) {
        setFontSize(getComputedStyle(sampleRef.current).fontSize);
      }
    }

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <div className="space-y-4">
      <p className="text-sm text-foreground/60">{width === 0 ? "計測中…" : `画面幅: ${width}px / 適用中のfont-size: ${fontSize}`}</p>
      <p ref={sampleRef} className="text-display font-bold">
        この見出しの大きさが変わります
      </p>
    </div>
  );
}

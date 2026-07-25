"use client";

import { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [label, setLabel] = useState("");
  const [active, setActive] = useState(false);

  const cursorX = useSpring(0, {
    damping: 24,
    stiffness: 280,
    mass: 0.45,
  });

  const cursorY = useSpring(0, {
    damping: 24,
    stiffness: 280,
    mass: 0.45,
  });

  useEffect(() => {
    function moveCursor(event: MouseEvent) {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);

      const target = event.target as HTMLElement;
      const interactiveElement = target.closest<HTMLElement>("[data-cursor]");

      if (interactiveElement) {
        setLabel(interactiveElement.dataset.cursor ?? "");
        setActive(true);
      } else {
        setLabel("");
        setActive(false);
      }
    }

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, [cursorX, cursorY]);

  return (
    <>
      <motion.div
        className={`cursor-ring ${active ? "cursor-active" : ""}`}
        style={{
          left: cursorX,
          top: cursorY,
        }}
      >
        {label && <span>{label}</span>}
      </motion.div>

      <motion.div
        className="cursor-dot"
        style={{
          left: cursorX,
          top: cursorY,
        }}
      />
    </>
  );
}
"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

type PreloaderProps = {
  onComplete: () => void;
};

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setProgress((current) => {
        const next = Math.min(current + Math.floor(Math.random() * 8) + 2, 100);

        if (next === 100) {
          window.clearInterval(interval);

          window.setTimeout(() => {
            setVisible(false);
            onComplete();
          }, 450);
        }

        return next;
      });
    }, 65);

    return () => window.clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="preloader"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="preloader-top">
            <span>IK / PORTFOLIO</span>
            <span>LOADING EXPERIENCE</span>
          </div>

          <div className="preloader-center">
            <motion.p
              key={progress}
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="preloader-number"
            >
              {String(progress).padStart(3, "0")}
            </motion.p>

            <p>DESIGN ENGINEER / FRONTEND DEVELOPER</p>
          </div>

          <div className="preloader-bottom">
            <div className="preloader-line">
              <motion.span
                animate={{ width: `${progress}%` }}
                transition={{ ease: "easeOut", duration: 0.2 }}
              />
            </div>

            <span>{progress}%</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
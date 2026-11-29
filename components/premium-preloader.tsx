"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

function NgPreloaderMark() {
  return (
    <svg
      viewBox="0 0 64 46"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-14 w-auto"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="preloaderGoldGrad"
          x1="8"
          y1="4"
          x2="54"
          y2="42"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFF0A6" />
          <stop offset="50%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>
      <motion.path
        d="M5 7H15.2L26.8 29.8V11.2C26.8 8.4 25.4 7.3 22.8 7V6H33.5V7C30.8 7.3 29.5 8.4 29.5 11.2V40H27.6L14.2 13.6V35.2C14.2 38 15.6 39.2 18.4 39.5V40.5H7.2V39.5C9.8 39.2 11.2 38 11.2 35.2V11.2C11.2 8.4 9.6 7.3 5 7Z"
        fill="url(#preloaderGoldGrad)"
        initial={{ opacity: 0.2, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      />
      <motion.path
        d="M42.5 11.5C35.2 11.5 29.8 17.2 29.8 25.6C29.8 34.4 35.6 40.5 43.8 40.5C47.5 40.5 50.8 39.3 53.2 37.3V28.4C53.2 26.3 54.4 25.3 56.8 25V24H44.6V25C47.2 25.3 48.5 26.3 48.5 28.4V36.8C47.1 37.4 45.6 37.7 44 37.7C38.4 37.7 34.8 32.8 34.8 25.6C34.8 18.6 38.2 14.3 43.2 14.3C46.9 14.3 49.4 16.5 50.6 20.1H51.8L51.3 12.2C48.8 11.7 45.7 11.5 42.5 11.5Z"
        fill="url(#preloaderGoldGrad)"
        initial={{ opacity: 0.2, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.12, ease: "easeOut" }}
      />
    </svg>
  );
}

export function PremiumPreloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;

    const finishLoading = () => {
      timer = setTimeout(() => setVisible(false), 350);
    };

    if (document.readyState === "complete") {
      finishLoading();
    } else {
      window.addEventListener("load", finishLoading, { once: true });
    }

    // Safety fallback so preloader never stays stuck on slow networks
    const fallback = setTimeout(() => setVisible(false), 2200);

    return () => {
      window.removeEventListener("load", finishLoading);
      if (timer) clearTimeout(timer);
      clearTimeout(fallback);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="ng-preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.45, ease: "easeInOut" },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#080808]"
          aria-label="Loading Noman Gulistan website"
          role="status"
        >
          {/* Ambient Gold Halo */}
          <motion.div
            animate={{ opacity: [0.25, 0.55, 0.25], scale: [0.95, 1.08, 0.95] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute h-56 w-56 rounded-full bg-amber-500/20 blur-[90px]"
            aria-hidden="true"
          />

          {/* Pulsing Ring + NG Monogram */}
          <div className="relative flex flex-col items-center gap-4">
            <div className="relative flex size-24 items-center justify-center rounded-2xl border border-amber-400/30 bg-[#11100c]/90 shadow-[0_0_40px_rgba(245,158,11,0.22)]">
              <motion.span
                animate={{ scale: [1, 1.16, 1], opacity: [0.45, 0, 0.45] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
                className="pointer-events-none absolute inset-0 rounded-2xl border border-amber-400/50"
                aria-hidden="true"
              />
              <NgPreloaderMark />
            </div>

            {/* Brand Title */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-center"
            >
              <p className="text-lg font-bold tracking-tight text-white">
                Noman Gulistan
              </p>
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-amber-400">
                Quran Academy Growth Specialist
              </p>
            </motion.div>

            {/* Animated Gold Progress Track */}
            <div className="mt-1 h-1 w-44 overflow-hidden rounded-full bg-zinc-800/90">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{
                  duration: 1.15,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-amber-400 to-transparent"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

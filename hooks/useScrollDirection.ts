"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Tracks scroll direction and returns whether the header should be visible.
 * - Always visible near the top of the page (< threshold px)
 * - Hides on scroll down, reappears on scroll up
 * - Uses requestAnimationFrame to throttle scroll handling
 */
export function useScrollDirection(threshold = 80) {
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const updateVisibility = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;

      if (currentY < threshold) {
        setVisible(true);
      } else if (delta > 0) {
        // scrolling down
        setVisible(false);
      } else if (delta < 0) {
        // scrolling up
        setVisible(true);
      }

      lastScrollY.current = currentY;
      ticking.current = false;
    };

    const onScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(updateVisibility);
        ticking.current = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return visible;
}

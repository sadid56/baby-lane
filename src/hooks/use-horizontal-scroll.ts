"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export interface UseHorizontalScrollOptions {
  threshold?: number;
  scrollFactor?: number;
  minScrollAmount?: number;
}

export function useHorizontalScroll<T extends HTMLElement = HTMLDivElement>({
  threshold = 6,
  scrollFactor = 0.55,
  minScrollAmount = 240,
}: UseHorizontalScrollOptions = {}) {
  const scrollRef = useRef<T>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;

    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > threshold);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - threshold);
  }, [threshold]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const frame = requestAnimationFrame(checkScroll);
    const resizeObserver = typeof ResizeObserver !== "undefined" ? new ResizeObserver(checkScroll) : null;
    const mutationObserver = typeof MutationObserver !== "undefined" ? new MutationObserver(checkScroll) : null;

    el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll, { passive: true });
    resizeObserver?.observe(el);
    mutationObserver?.observe(el, { childList: true });

    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
      resizeObserver?.disconnect();
      mutationObserver?.disconnect();
    };
  }, [checkScroll]);

  const scrollByDirection = useCallback(
    (direction: "left" | "right") => {
      const el = scrollRef.current;
      if (!el) return;

      const amount = Math.max(el.clientWidth * scrollFactor, minScrollAmount);
      el.scrollBy({
        left: direction === "left" ? -amount : amount,
        behavior: "smooth",
      });
    },
    [scrollFactor, minScrollAmount],
  );

  return { scrollRef, canScrollLeft, canScrollRight, scrollByDirection, checkScroll };
}

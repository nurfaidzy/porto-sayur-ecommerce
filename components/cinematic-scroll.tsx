"use client";

import { useEffect } from "react";
import { animate } from "motion/react";

const SECTION = "cinematic-section";
const STEP_RATIO = 0.72;
const SNAP_DISTANCE = 1.5;
const WHEEL_GAP = 160;
const INTERRUPT_GAP = 260;

function layoutTop(element: HTMLElement) {
  let top = 0;
  let node: HTMLElement | null = element;
  while (node) {
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return top;
}

export function CinematicScroll() {
  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const root = document.documentElement;
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main > section"),
    ).filter((section) => section.offsetHeight > window.innerHeight * 0.3);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.04 },
    );

    const viewport = window.innerHeight;
    for (const section of sections) {
      section.classList.add(SECTION);
      if (section.getBoundingClientRect().top < viewport * 0.9) {
        section.classList.add("is-visible");
      }
      observer.observe(section);
    }
    root.classList.add("cinematic-scroll", "cinematic-ready");

    function revealFocused(event: FocusEvent) {
      if (!(event.target instanceof Element)) return;
      event.target.closest("main > section")?.classList.add("is-visible");
    }
    document.addEventListener("focusin", revealFocused);

    let animation: { stop: () => void } | null = null;
    let lastWheel = 0;
    let lastStep = 0;

    function step(direction: 1 | -1) {
      const offset =
        Number.parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
      const y = window.scrollY + offset + 2;
      const rawTops = sections.map(layoutTop);
      const tops = rawTops.map((top) => top - offset);
      let index = 0;
      for (let i = 0; i < rawTops.length; i += 1) {
        if (rawTops[i] <= y) index = i;
      }

      const nextIndex = index + direction;
      const nextTop = tops[nextIndex];
      const maxScroll = root.scrollHeight - window.innerHeight;
      let target = window.scrollY + direction * window.innerHeight * STEP_RATIO;

      if (nextTop !== undefined) {
        const distance = Math.abs(nextTop - window.scrollY);
        if (distance <= window.innerHeight * SNAP_DISTANCE) target = nextTop;
      }

      target = Math.max(0, Math.min(maxScroll, target));
      if (Math.abs(target - window.scrollY) < 2) return;

      animation?.stop();
      const from = window.scrollY;
      animation = animate(from, target, {
        type: "spring",
        bounce: 0,
        duration: 0.65,
        onUpdate: (value) => {
          window.scrollTo({ top: value, behavior: "instant" });
        },
        onComplete: () => {
          animation = null;
        },
      });
    }

    function onWheel(event: WheelEvent) {
      if (
        event.defaultPrevented ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey ||
        Math.abs(event.deltaY) < 4 ||
        Math.abs(event.deltaY) < Math.abs(event.deltaX)
      ) {
        return;
      }

      if (
        document.querySelector(
          '[role="dialog"][data-state="open"], [data-slot="sheet-content"][data-state="open"], [role="listbox"], [data-slot="select-content"]',
        )
      ) {
        return;
      }

      const target = event.target;
      if (
        target instanceof Element &&
        target.closest('input, textarea, select, [contenteditable="true"]')
      ) {
        return;
      }

      event.preventDefault();
      const now = performance.now();
      const fresh = now - lastWheel > WHEEL_GAP;
      lastWheel = now;
      if (!fresh) return;

      if (animation) {
        if (now - lastStep < INTERRUPT_GAP) return;
        animation.stop();
        animation = null;
      }

      lastStep = now;
      step(event.deltaY > 0 ? 1 : -1);
    }

    window.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      window.removeEventListener("wheel", onWheel);
      document.removeEventListener("focusin", revealFocused);
      animation?.stop();
      observer.disconnect();
      root.classList.remove("cinematic-scroll", "cinematic-ready");
      for (const section of sections) {
        section.classList.remove(SECTION, "is-visible");
      }
    };
  }, []);

  return null;
}

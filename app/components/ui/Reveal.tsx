"use client";

import { useEffect, useRef, type ComponentProps } from "react";

// Plays a one-time entrance on every [data-reveal] inside it (or on itself, if
// it has none) when that element scrolls into view. The styles are in
// globals.css. Only elements at the bottom edge of the screen or below it are
// hidden first, so the content stays visible without JavaScript.
const Reveal = (props: ComponentProps<"div">) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const inside = [...root.querySelectorAll<HTMLElement>("[data-reveal]")];
    const targets = (inside.length ? inside : [root]).filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight * 0.92,
    );
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach(({ target }, i) => {
            const el = target as HTMLElement;
            el.style.setProperty("--reveal-delay", `${i * 140}ms`);
            el.dataset.revealState = "in";
            observer.unobserve(el);
          });
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    targets.forEach((el) => {
      el.dataset.revealState = "wait";
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      targets.forEach((el) => delete el.dataset.revealState);
    };
  }, []);

  return <div ref={ref} {...props} />;
};

export default Reveal;

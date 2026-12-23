"use client";

import { ArrowUp } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function InterfaceEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const targets = document.querySelectorAll<HTMLElement>(
      "main > section, .product-card, .category-row, .step, .metric, .form-panel, .summary, .track-card",
    );
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = reduceMotion
      ? undefined
      : new IntersectionObserver(
          (entries, currentObserver) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                currentObserver.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.12, rootMargin: "0px 0px -24px 0px" },
        );

    targets.forEach((target) => {
      if (observer) {
        target.classList.add("scroll-reveal");
        observer.observe(target);
      }
    });

    let frame = 0;
    const updateScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const scrollableHeight = root.scrollHeight - window.innerHeight;
        root.style.setProperty(
          "--scroll-progress",
          scrollableHeight > 0 ? String(window.scrollY / scrollableHeight) : "0",
        );
        root.toggleAttribute("data-scrolled", window.scrollY > 480);
      });
    };
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);

    const finePointer = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    root.toggleAttribute("data-custom-cursor", finePointer.matches);
    const updatePointer = (event: PointerEvent) => {
      root.style.setProperty("--pointer-x", `${event.clientX}px`);
      root.style.setProperty("--pointer-y", `${event.clientY}px`);
    };
    const updateCursorTarget = (event: PointerEvent) => {
      const target = event.target;
      root.toggleAttribute(
        "data-cursor-hover",
        target instanceof Element && Boolean(target.closest("a, button, [role='button']")),
      );
    };
    if (finePointer.matches) {
      window.addEventListener("pointermove", updatePointer, { passive: true });
      window.addEventListener("pointerover", updateCursorTarget, { passive: true });
    }

    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      root.removeAttribute("data-custom-cursor");
      root.removeAttribute("data-cursor-hover");
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
      window.removeEventListener("pointermove", updatePointer);
      window.removeEventListener("pointerover", updateCursorTarget);
    };
  }, [pathname]);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <div className="custom-cursor" aria-hidden="true" />
      <button
        className="back-to-top"
        type="button"
        aria-label="Back to top"
        title="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <ArrowUp size={18} />
      </button>
    </>
  );
}

"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { usePageVisible } from "@/lib/page-visibility";
import { useReducedMotion } from "motion/react";

/** Progressive enhancement. Content is visible even before the observer runs. */
export function SectionMotion() {
  const pathname = usePathname();
  const visible = usePageVisible();
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced || !visible || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        target.toggleAttribute("data-in-view", isIntersecting);
        if (isIntersecting) target.setAttribute("data-entered", "");
      }
    });
    const elements = document.querySelectorAll(
      "main section > h2, main section > div > h2, .update-card, .page-routes, .feature-inventory, .docs-shell .adaptive-grid, #tour-panel, .demo-console",
    );
    elements.forEach(el => observer.observe(el));
    return () => {
      observer.disconnect();
      elements.forEach(el => el.removeAttribute("data-in-view"));
    };
  }, [pathname, reduced, visible]);
  return null;
}

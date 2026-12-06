import { useEffect, useRef, useState } from "react";

export default function Reveal({
  children,
  className = "",
  delay = 0,
  as: Component = "div",
  threshold = 0.12,
  enabled = true,
}) {
  const ref = useRef(null);
  const [state, setState] = useState("idle"); // "idle" | "in" | "out"
  const hasEnteredRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!enabled) {
      hasEnteredRef.current = false;
      return undefined;
    }

    if (!el || typeof IntersectionObserver === "undefined") {
      setState("in");
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          hasEnteredRef.current = true;
          setState("in");
        } else if (hasEnteredRef.current) {
          setState("out");
        }
      },
      {
        threshold,
        rootMargin: "0px 0px -24px 0px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [enabled, threshold]);

  const stateClass =
    state === "in"
      ? "fade-section--visible"
      : state === "out"
        ? "fade-section--exit"
        : "";

  return (
    <Component
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`fade-section ${stateClass} ${className}`}
    >
      {children}
    </Component>
  );
}

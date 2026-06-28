"use client";

import { useEffect, useRef, useState } from "react";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: "rd1" | "rd2" | "rd3";
  as?: keyof React.JSX.IntrinsicElements;
  style?: React.CSSProperties;
  id?: string;
}

/**
 * Wraps content with the original site's `.reveal` fade-up-on-scroll behavior,
 * using IntersectionObserver client-side instead of a global script.
 */
export default function Reveal({
  children,
  className = "",
  delay,
  as = "div",
  style,
  id,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setVisible(true);
        });
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const Tag = as as React.ElementType;
  const classes = ["reveal", delay, className, visible ? "visible" : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag ref={ref} className={classes} style={style} id={id}>
      {children}
    </Tag>
  );
}

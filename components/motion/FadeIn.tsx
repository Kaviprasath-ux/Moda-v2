"use client";

import { ReactNode, useEffect, useState } from "react";

interface FadeInProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  direction?: "up" | "down" | "none";
  distance?: number;
}

/**
 * FadeIn
 *
 * Elegant opacity + translateY animation triggered on mount.
 * Subtle, slow motion befitting luxury aesthetic.
 * No external animation libraries required.
 */
export function FadeIn({
  children,
  className = "",
  delay = 0,
  duration = 600,
  direction = "up",
  distance = 20,
}: FadeInProps) {
  const [hasMounted, setHasMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setHasMounted(true);
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay + 50); // Small buffer for hydration

    return () => clearTimeout(timer);
  }, [delay]);

  // Server-side and initial client render: show content immediately
  // to prevent flash of invisible content
  if (!hasMounted) {
    return <div className={className}>{children}</div>;
  }

  const getTransform = () => {
    if (!isVisible) {
      switch (direction) {
        case "up":
          return `translateY(${distance}px)`;
        case "down":
          return `translateY(-${distance}px)`;
        default:
          return "translateY(0)";
      }
    }
    return "translateY(0)";
  };

  return (
    <div
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: getTransform(),
        transition: `opacity ${duration}ms ease-out, transform ${duration}ms ease-out`,
      }}
    >
      {children}
    </div>
  );
}

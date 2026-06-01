"use client";

// Excerpt from the-grid — shared Framer Motion variant library.
// Centralizing variants keeps every section on the same motion language
// (timing, easing, stagger) and respects prefers-reduced-motion globally
// via <MotionConfig reducedMotion="user"> at the layout root.

import { motion, AnimatePresence, useScroll, useTransform, type Variants } from "framer-motion";

// ── F1-inspired animation variants ──────────────────────────────────

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export const heroTitle: Variants = {
  hidden: { opacity: 0, y: 50, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

export const cardHover = {
  rest: { scale: 1, y: 0 },
  hover: { scale: 1.02, y: -6, transition: { duration: 0.3, ease: "easeOut" } },
};

// ── Default viewport / transition config ────────────────────────────

export const viewport = { once: true, margin: "-80px" as const };

export const smoothTransition = {
  duration: 0.7,
  ease: [0.25, 0.1, 0.25, 1] as const,
};

// Re-export motion primitives so sections import a single module.
export { motion, AnimatePresence, useScroll, useTransform };

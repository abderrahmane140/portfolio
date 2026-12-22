import { useReducedMotion } from "motion/react";

export function useReveal() {
  const reduced = useReducedMotion();
  return (delay = 0) => reduced ? {} : {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.08 },
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
  };
}

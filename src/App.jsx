import { MotionConfig, motion, useMotionValue, useReducedMotion, useScroll, useSpring } from "motion/react";
import About from "./components/About";
import Experience from "./components/Experience";
import Hero from "./components/Hero";
import Projects from "./components/Projects";

function App() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const spring = { stiffness: 230, damping: 30 };
  const left = useSpring(x, spring);
  const top = useSpring(y, spring);

  return (
    <MotionConfig reducedMotion="user">
      <div
        onMouseMove={event => {
          x.set(event.clientX - 200);
          y.set(event.clientY - 200);
        }}
        className="relative bg-slate-900 pl-11 md:pl-16"
      >
        {!reduced && (
          <>
            <motion.div
              className="pointer-events-none fixed left-0 top-0 z-10 size-[400px]"
              style={{ x: left, y: top, background: "radial-gradient(circle, #c4b5fd1a, transparent 70%)" }}
            />
            <motion.div
              className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-purple-300"
              style={{ scaleX: scrollYProgress }}
            />
          </>
        )}
        <Hero />
        <main className="mx-auto max-w-6xl px-4">
          <About />
          <Experience />
          <Projects />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;

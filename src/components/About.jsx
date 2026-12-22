import { motion } from "motion/react";
import { useReveal } from "../useReveal";
import Avatar from "./Avatar";


export default function About() {
  const reveal = useReveal();
  return (
    <section
      id="introduction"
      className="min-h-screen px-2 lg:px-4 pb-10"
    >
      <div className="mx-auto flex flex-col gap-6 text-slate-400 max-w-5xl">
        <div className="intro">
          <div>
            <motion.h1 {...reveal(0)}>Hey, I’m Abderrahmane<span>.</span></motion.h1>
            <motion.p {...reveal(0.1)} className="role">I’m a <strong>Full Stack Developer</strong></motion.p>
            <motion.p {...reveal(0.2)}>I build modern, reliable, and user-friendly web applications. I bring accessible, pixel-perfect digital experiences to life on the web.</motion.p>
            <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }} {...reveal(0.3)} href="mailto:bsarabderrahmane01@gmail.com">Contact me</motion.a>
          </div>
        </div>
        <motion.div {...reveal()} id="about" className="about-heading scroll-mt-8">
          <h2 className="section-title">about me</h2>
          <Avatar />
        </motion.div>
        <motion.p {...reveal()} className="text-sm md:text-base lg:text-lg lg:leading-7">
          I work across the full stack, creating
          responsive front-end interfaces and scalable back-end systems with
          technologies such as React, Laravel, Node.js, TypeScript, and MySQL.
        </motion.p>

        <motion.p {...reveal()} className="text-sm md:text-base lg:text-lg lg:leading-7">
          I enjoy turning ideas into practical products, from real-time tracking
          applications and e-commerce platforms to REST APIs and data-driven
          dashboards. I care about clean code, performance, maintainability, and
          delivering a smooth user experience.
        </motion.p>

        <motion.p {...reveal()} className="text-sm md:text-base lg:text-lg lg:leading-7">
          I am also currently expanding my skills in the AI field through
          Python, data analysis, and machine learning. My goal is to combine
          strong software-development foundations with AI to build useful,
          intelligent applications.
        </motion.p>

        <motion.p {...reveal()} className="text-sm md:text-base lg:text-lg lg:leading-7">
          You can connect with me on{" "}
          <a
            className="text-white hover:text-purple-300 underline underline-offset-4"
            href="https://www.linkedin.com/in/abderrahman-bsar"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          , where I share my learning journey and projects in software
          development, programming, and AI.
        </motion.p>

        <motion.p {...reveal()} className="text-sm md:text-base lg:text-lg lg:leading-7">
          I’m open to opportunities where I can contribute, learn, and grow. If
          you have an opportunity that matches my profile, feel free to{" "}
          <a
            className="text-white hover:text-purple-300 underline underline-offset-4"
            href="mailto:bsarabderrahmane01@gmail.com"
          >
            contact me
          </a>
          .
        </motion.p>
      </div>
    </section>
  );
}

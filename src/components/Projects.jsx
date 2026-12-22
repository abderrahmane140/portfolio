import { motion } from "motion/react";
import { FaBrain, FaGithub } from "react-icons/fa";
import { FiExternalLink, FiMessageSquare, FiLayers } from "react-icons/fi";
import { data } from "../data";
import { useReveal } from "../useReveal";

const artwork = {
  6: FiMessageSquare,
  7: FaBrain,
  8: FiLayers,
};

export default function Projects() {
  const reveal = useReveal();

  return (
    <section id="projects" className="px-2 lg:px-4 py-16">
      <motion.h2 {...reveal()} className="projects-heading">
        <span>Projects<span className="text-purple-300">.</span></span>
      </motion.h2>
      <div className="project-grid">
        {data.map(({ id, title, description, technology, img, link, live }, index) => {
          const Icon = artwork[id] || FiLayers;
          return (
            <motion.article key={id} {...reveal((index % 2) * 0.09)}>
              <a className="project-preview" href={live || link} target="_blank"
                rel="noopener noreferrer" aria-label={title}>
                {img ? (
                  <img src={img} loading="lazy" alt="" />
                ) : (
                  <div className="project-art" aria-hidden="true">
                    <Icon />
                  </div>
                )}
              </a>
              <div className="project-row">
                <h3><a href={live || link} target="_blank" rel="noopener noreferrer">{title}</a></h3>
                <span className="h-px flex-1 bg-slate-600" />
                <div className="flex">
                  <a href={link} target="_blank" rel="noopener noreferrer" aria-label={title + " on GitHub"}>
                    <FaGithub />
                  </a>
                  {live && (
                    <a href={live} target="_blank" rel="noopener noreferrer" aria-label={"Visit " + title}>
                      <FiExternalLink />
                    </a>
                  )}
                </div>
              </div>
              <p className="mb-3 text-sm leading-relaxed text-purple-300">{technology.join(" – ")}</p>
              <p className="leading-relaxed text-slate-300">
                {description}{" "}
                <a className="whitespace-nowrap font-medium text-purple-300 hover:underline"
                  href={link} target="_blank" rel="noopener noreferrer">
                  Learn more ›
                </a>
              </p>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

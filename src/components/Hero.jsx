import { motion } from "motion/react";
import { useReveal } from "../useReveal";
import { MdEmail } from "react-icons/md";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { useState, useEffect } from "react";


const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
];

export default function Hero() {
  const [activeLink, setActiveLink] = useState("#about");

  useEffect(() => {
    const sections = navLinks.map(({ href }) => document.querySelector(href));
    const update = () => {
      const current = sections.findLast(
        section => section.getBoundingClientRect().top <= window.innerHeight * 0.4
      );
      setActiveLink(current ? `#${current.id}` : "#about");
    };

    update();
    window.addEventListener("scroll", update);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <header id="home" className="flex h-16 items-center justify-between px-2 md:px-8">
      <SocialLinks />
      <a className="hidden sm:block rounded border border-purple-300 px-6 py-2 text-purple-300 hover:bg-purple-300/10" href="mailto:bsarabderrahmane01@gmail.com">Say hi!</a>
      <nav className="section-nav" aria-label="Main navigation">
        <a href="#home" className="brand" aria-label="Back to top">
          <img src="/m.png" alt="" className="w-6 md:w-8 h-auto" />
        </a>
        {navLinks.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            aria-current={activeLink === href ? "location" : undefined}
          >
            <span>{label}</span>
          </a>
        ))}
      </nav>

    </header>
  );
}

function SocialLinks() {
  const reveal = useReveal();
  const socialLinks = [
    { href: "mailto:bsarabderrahmane01@gmail.com", Icon: MdEmail, label: "Email" },
    { href: "https://github.com/abderrahmane140", Icon: FaGithub, label: "GitHub" },
    { href: "https://www.linkedin.com/in/abderrahman-bsar", Icon: FaLinkedin, label: "LinkedIn" },
    { href: "https://x.com/bsr2781", Icon: FaXTwitter, label: "Twitter" },
  ];

  return (
      <div className="flex justify-center" aria-label="Social links">
        <ul className="flex items-center gap-2">
          {socialLinks.map(({ href, Icon, label }, i) => (
            <motion.li key={href} {...reveal(i * 0.07)}>
              <motion.a whileHover={{ y: -4 }} whileTap={{ scale: 0.9 }}
                href={href}
                aria-label={label}
                className="inline-grid h-11 w-11 place-items-center text-slate-400 hover:text-purple-300 transition-colors duration-300"
              >
                <Icon size={24} />
              </motion.a>
            </motion.li>
          ))}
        </ul>
      </div>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center px-4 py-10"
    >
      <div className="flex flex-col justify-center gap-6 mb-6 text-gray-400 opacity-80 max-w-4xl">
        <p className="text-sm md:text-base lg:text-lg lg:leading-7">
          I’m a software developer focused on building modern, reliable, and
          user-friendly web applications. I work across the full stack, creating
          responsive front-end interfaces and scalable back-end systems with
          technologies such as React, Laravel, Node.js, TypeScript, and MySQL.
        </p>

        <p className="text-sm md:text-base lg:text-lg lg:leading-7">
          I enjoy turning ideas into practical products, from real-time tracking
          applications and e-commerce platforms to REST APIs and data-driven
          dashboards. I care about clean code, performance, maintainability, and
          delivering a smooth user experience.
        </p>

        <p className="text-sm md:text-base lg:text-lg lg:leading-7">
          I am also currently expanding my skills in the AI field through
          Python, data analysis, and machine learning. My goal is to combine
          strong software-development foundations with AI to build useful,
          intelligent applications.
        </p>

        <p className="text-sm md:text-base lg:text-lg lg:leading-7">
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
        </p>

        <p className="text-sm md:text-base lg:text-lg lg:leading-7">
          I’m open to opportunities where I can contribute, learn, and grow. If
          you have an opportunity that matches my profile, feel free to{" "}
          <a
            className="text-white hover:text-purple-300 underline underline-offset-4"
            href="mailto:bsarabderrahmane01@gmail.com"
          >
            contact me
          </a>
          .
        </p>
      </div>
    </section>
  );
}
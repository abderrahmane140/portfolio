export const data = [
  {
    id: 1,
    title: "Tool Selling Platform",
    description:
      "An e-commerce web application that allows users to browse and purchase various tools. Customers can add products to a cart and securely checkout. An integrated admin panel gives the business owner full control over product management, orders, and user data.",
    technology: ["Laravel", "Tailwind CSS", "Laravel Breeze"],
    link: "https://github.com/AbdeljalilRa/AZ-Douzani-services",
    img: "/img/tools_service.png",
    live: "http://tools-service.byethost5.com/",
  },
  {
    id: 2,
    title: "Transport Tracking Application",
    description:
      "A real-time transport tracking platform that lets users monitor vehicle locations on an interactive map. It uses WebSockets for live location updates and provides an intuitive tracking experience.",
    technology: [
      "React.js",
      "Laravel 12",
      "WebSockets",
      "Laravel Reverb",
      "Leaflet",
      "Zustand",
      "MySQL",
    ],
    link: "https://github.com/abderrahmane140/transpTrack",
    img: "/img/transport_tracking.png",
    live: false,
  },
  {
    id: 3,
    title: "Go Rate Limiter",
    description:
      "A rate-limiting service built in Go to control request frequency and protect APIs from excessive traffic.",
    technology: ["Go", "Goroutines", "Channels", "sync.Mutex"],
    link: "https://github.com/abderrahmane140/rate-limiter",
    img: "/img/go_rate_limiter.png",
    live: false,
  },
  {
    id: 4,
    title: "Car Rental",
    description:
      "A car rental application where users can search and reserve cars by brand, pay securely with Stripe, and automatically receive a rental contract.",
    technology: [
      "Laravel",
      "React.js",
      "Tailwind CSS",
      "React Query",
      "Framer Motion",
      "Stripe",
    ],
    link: "https://github.com/abderrahmane140/location-voiture-app",
    img: "/img/car_rental_project.png",
    live: false,
  },
  {
    id: 5,
    title: "Shopping Cart Simplifier",
    description:
      "A full-stack analytics application for e-commerce administrators to analyze sales data through an interactive dashboard with bar and pie charts.",
    technology: ["Vue.js", "Node.js", "TypeScript", "Chart.js", "MongoDB"],
    link: "https://github.com/abderrahmane140/Outil-simplifi-d-analyse-des-paniers-d-achat",
    img: "/img/Simplif_tool.png",
    live: false,
  },
];

export const experiences = [
  {
    title: "Backend Developer Intern",
    job: "Internship - Cosmic Data",
    date: "June 2026 - Aug 2026",
    contents: [
      "Developed REST APIs for a survey platform using Node.js, Express.js, Prisma, and PostgreSQL.",
      "Implemented CRUD operations, survey publishing, response management, and statistics features.",
      "Containerized the application with Docker and tested APIs using Postman.",
      "Contributed to the company website using Nuxt 4, Vue 3.5, TypeScript, Bun, Tailwind CSS, and Shadcn Nuxt.",
      "Worked with Sentry, Vitest, and Playwright for monitoring and testing.",
    ],
  },
  {
    title: "Web Developer",
    job: "Internship - SMART SERVICES & TOOLS",
    date: "May 2025 - Jun 2025",
    contents: [
      "Developed an educational course scraping application using Laravel.",
      "Stored structured data in MySQL and created a dynamic filtering interface.",
      "Built the Blade interface with Tailwind CSS.",
    ],
  },
  {
    title: "Web Developer",
    job: "Freelance - Networx",
    date: "Feb 2023 - May 2024",
    contents: [
      "Designed a product and order management application for a B2B e-commerce website.",
      "Used Laravel Breeze for the backend and Blade with Tailwind CSS for the frontend.",
      "Implemented admin authentication and CRUD operations.",
    ],
  },
  {
    title: "Web Developer",
    job: "Internship - BC SKILLS",
    date: "Feb 2024 - Apr 2024",
    contents: [
      "Developed a car rental application using Laravel and React.js.",
      "Created REST APIs to manage users, vehicles, and reservations.",
      "Integrated an admin dashboard using React Query, Chart.js, and Tailwind CSS.",
    ],
  },
];
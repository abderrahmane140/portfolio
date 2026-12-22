export const data = [
  {
    id: 1,
    title: "B2B Tool Selling Platform",
    description:
      "An e-commerce web application that allows users to browse and purchase various tools. Customers can add products to a cart and securely checkout. A responsive admin panel with secure sign-in gives the business owner full control over product management, orders, and user data.",
    technology: ["PHP", "Laravel", "Laravel Breeze", "Blade", "Tailwind CSS"],
    link: "https://github.com/AbdeljalilRa/AZ-Douzani-services",
    img: "/img/tools_service.png",
    live: "https://tools-service.byethost5.com/?i=1",
  },
  {
    id: 2,
    title: "Transport Tracking Application",
    description:
      "A real-time transport tracking platform that lets users monitor vehicle locations on an interactive map. Laravel Reverb broadcasts vehicle positions over WebSockets. Laravel Echo updates the React Leaflet map as vehicles move.",
    technology: [
      "React.js",
      "Laravel 12",
      "WebSockets",
      "Laravel Reverb",
      "Laravel Echo",
      "Leaflet",
      "React Leaflet",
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
      "A dependency-free, open-source Go package with a shared interface for token bucket and fixed window limits. Thread-safe middleware tracks each client and returns HTTP 429 for excess requests. Includes race-detector tests and a setup guide.",
    technology: ["Go", "net/http", "Goroutines", "Channels", "sync.Mutex", "Go Modules", "Git", "GitHub"],
    link: "https://github.com/abderrahmane140/rate-limiter",
    img: "/img/go_rate_limiter.png",
    live: false,
  },
  {
    id: 6,
    title: "Customer Support Chatbot",
    description: "I cleaned support data and fine-tuned Qwen2.5-1.5B with LoRA and 4-bit QLoRA. I evaluated responses using BLEU, ROUGE and BERTScore. Serving the model with vLLM made inference about 20× faster.",
    technology: ["Python", "PyTorch", "Hugging Face Transformers", "PEFT", "TRL", "bitsandbytes", "vLLM", "Pandas", "Scikit-learn", "Matplotlib"],
    link: "https://github.com/abderrahmane140/customer-support-chatbot",
  },
  {
    id: 7,
    title: "Brain Tumor Detection & Classification",
    description: "I used InceptionV3 for feature extraction and fine-tuning on MRI scans, then YOLOv8 to locate tumors. MLflow tracks experiments, Airflow automates the pipeline, and a Streamlit interface calls the models through FastAPI.",
    technology: ["Python", "TensorFlow/Keras", "InceptionV3", "YOLOv8", "OpenCV", "MLflow", "Airflow", "FastAPI", "Streamlit"],
    link: "https://github.com/abderrahmane140/Brain-tumor-project",
  },
  {
    id: 8,
    title: "Store Microservices",
    description: "A React storefront connects to separate Node.js services for orders, products and authentication through an API gateway. Kafka carries events between services, and JWTs authenticate users.",
    technology: ["JavaScript", "React", "Node.js", "Express.js", "Apache Kafka", "JWT", "Axios"],
    link: "https://github.com/abderrahmane140/store-microservice",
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
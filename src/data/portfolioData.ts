import type { PortfolioData, ProjectFilterCategory } from "../types/portfolio";

export const projectFilterCategories: ("All" | ProjectFilterCategory)[] = [
  "All",
  "Data & ML",
  "Web Development",
];

export const projectFilterDescriptions: Record<
  "All" | ProjectFilterCategory,
  string
> = {
  All: "A selection of projects showcasing practical applications of machine learning, data analysis, and modern web technologies.",
  "Data & ML":
    "Hands-on projects covering data science pipelines, predictive modeling, and interactive dashboards.",
  "Web Development":
    "Full-stack web applications and interactive interfaces built with modern frontend systems.",
};

export const portfolioData: PortfolioData = {
  profile: {
    initials: "SF",
    fullName: "Salman Faris Alhaitami",
    degree: "S.Kom.",
    headline: "Web Development & Data Solutions",
    titleTag: "FULL-STACK WEB • DATA • MACHINE LEARNING",
    university: "Universitas Komputer Indonesia",
    graduationYear: "2026",
    location: "Karawang, Indonesia",
    openToRoles: true,
    bio: "Informatics Engineering graduate from Universitas Komputer Indonesia (Magna Cum Laude), specializing in full-stack web applications, Data Science, and Machine Learning pipelines. Experienced in translating complex data insights and computational algorithms into scalable, production-ready digital solutions.",
    ipk: "3.80 / 4.00",
    workPreference: "Open to Work",
    avatarUrl: "/profile.jpg",
    email: "salmanfarisalhaitami@gmail.com",
    githubUrl: "https://github.com/SalmanFrs",
    linkedinUrl: "https://www.linkedin.com/in/salman-faris-alhaitami",
    cvUrlId: "/CV-Salman-Faris-Alhaitami-ID.pdf",
    cvUrlEn: "/CV-Salman-Faris-Alhaitami-EN.pdf",
  },

  skills: [
    {
      id: "languages",
      title: "Programming Languages",
      icon: "code",
      description:
        "Foundational programming syntax and algorithms for system development and analytics.",
      skills: [
        { name: "Python", highlight: true, colorVariant: "secondary" },
        { name: "JavaScript", highlight: true, colorVariant: "secondary" },
        { name: "TypeScript", highlight: true, colorVariant: "secondary" },
        { name: "PHP", colorVariant: "neutral" },
        { name: "SQL", colorVariant: "neutral" },
      ],
    },
    {
      id: "datascience",
      title: "Data Science, Visualization & NLP",
      icon: "query_stats",
      description:
        "Numerical analysis, statistical modeling, data visualization, and natural language processing.",
      skills: [
        { name: "Pandas", highlight: true, colorVariant: "primary" },
        { name: "NumPy", highlight: true, colorVariant: "primary" },
        { name: "Scikit-learn", colorVariant: "primary" },
        { name: "Matplotlib", colorVariant: "neutral" },
        { name: "Seaborn", colorVariant: "neutral" },
        { name: "Jupyter Notebook", colorVariant: "neutral" },
        { name: "Tableau", highlight: true, colorVariant: "secondary" },
        { name: "Sastrawi", colorVariant: "neutral" },
        { name: "TF-IDF", colorVariant: "neutral" },
        { name: "Multinomial Naive Bayes", colorVariant: "neutral" },
      ],
    },
    {
      id: "webdev",
      title: "Web Development",
      icon: "web",
      description:
        "Component architecture, responsive styling, and scalable server-side API services.",
      skills: [
        { name: "HTML", colorVariant: "neutral" },
        { name: "CSS", colorVariant: "neutral" },
        { name: "React", highlight: true, colorVariant: "secondary" },
        { name: "Vite", colorVariant: "neutral" },
        { name: "Next.js", highlight: true, colorVariant: "secondary" },
        { name: "Tailwind CSS", colorVariant: "neutral" },
        { name: "Laravel", highlight: true, colorVariant: "secondary" },
        { name: "REST API", colorVariant: "neutral" },
      ],
    },
    {
      id: "ml_cv",
      title: "Machine Learning & Computer Vision",
      icon: "graphic_eq",
      description:
        "Deep learning models, object detection, image processing, and unsupervised learning algorithms.",
      skills: [
        { name: "PyTorch", highlight: true, colorVariant: "primary" },
        { name: "YOLOv11", highlight: true, colorVariant: "secondary" },
        { name: "ONNX Runtime", colorVariant: "secondary" },
        { name: "OpenCV", colorVariant: "neutral" },
        { name: "scikit-image", colorVariant: "neutral" },
        { name: "FFT", colorVariant: "neutral" },
        { name: "Isolation Forest", colorVariant: "neutral" },
        { name: "K-Means", colorVariant: "neutral" },
      ],
    },
    {
      id: "db_tools",
      title: "Databases & Development Tools",
      icon: "database",
      description:
        "Relational databases, version control, development environments, and deployment platforms.",
      colSpan: "md:col-span-2 lg:col-span-2",
      skills: [
        { name: "MySQL", highlight: true, colorVariant: "secondary" },
        { name: "PostgreSQL", highlight: true, colorVariant: "secondary" },
        { name: "Prisma ORM", colorVariant: "neutral" },
        { name: "Git", colorVariant: "neutral" },
        { name: "GitHub", colorVariant: "neutral" },
        { name: "VS Code", colorVariant: "neutral" },
        { name: "Google Colab", colorVariant: "neutral" },
        {
          name: "Hugging Face Spaces",
          highlight: true,
          colorVariant: "primary",
        },
        { name: "Vercel", colorVariant: "neutral" },
        { name: "Replicate API", colorVariant: "neutral" },
      ],
    },
  ],

  projects: [
    {
      id: "fate-series-website",
      title: "Fate Series Information Website",
      subtitle: "Informational website about the Fate series",
      category: "Static Website",
      filterCategories: ["Web Development"],
      tagLabel: "Personal Project",
      image: "/images/fate-series.png",
      images: ["/images/fate-series.png"],
      description:
        "My first website, developed an informational website about the Fate series using HTML and W3.CSS, with a small amount of embedded JavaScript.",
      techStack: [
        { name: "HTML", colorVariant: "primary" },
        { name: "CSS", colorVariant: "secondary" },
        { name: "JavaScript", colorVariant: "neutral" },
      ],
      liveDemoUrl: "https://salmanfrs.github.io/",
      githubUrl: "https://github.com/SalmanFrs/SalmanFrs.github.io",
    },
    {
      id: "hoyoverse-website",
      title: "HoYoverse Games Website",
      subtitle: "An informational website about HoYoverse games",
      category: "Static Website",
      filterCategories: ["Web Development"],
      tagLabel: "Application Project",
      image: "/images/hoyoverse.png",
      images: ["/images/hoyoverse.png"],
      description:
        "Developed an informational website about HoYoverse and several of its games using HTML, CSS, and JavaScript as part of the Code Lab UNIKOM application process.",
      techStack: [
        { name: "HTML", colorVariant: "primary" },
        { name: "CSS", colorVariant: "secondary" },
        { name: "JavaScript", colorVariant: "neutral" },
      ],
      liveDemoUrl:
        "https://salmanfrs.github.io/WEB_10122145_SalmanFaris_PABCL2024/",
      githubUrl:
        "https://github.com/SalmanFrs/WEB_10122145_SalmanFaris_PABCL2024",
    },
    {
      id: "australia-bushfire-monitor",
      title: "Australia Bushfire Monitor (2023)",
      subtitle: "Spatio-temporal hotspot & radiative power analytics",
      category: "Tableau Dashboard",
      tagLabel: "Data Analysis",
      filterCategories: ["Data & ML"],
      image: "/images/australia-bushfire-dashboard.png",
      description:
        "Interactive spatio-temporal intelligence dashboard analyzing 394,180 NASA FIRMS MODIS satellite hotspot records across Australia in 2023 (74.73 MW average Fire Radiative Power). Features spatial grid-binning for high-density map rendering, dynamic peak callout detection (October peak: 126,259 hotspots), interactive cross-filtering across monthly trend, provincial rankings, and spatial map views, plus confidence tier and time-of-day controls.",
      techStack: [
        { name: "Tableau", colorVariant: "primary" },
        { name: "Spatial Grid-Binning", colorVariant: "secondary" },
        { name: "Dashboard Actions", colorVariant: "neutral" },
        { name: "Calculated Fields", colorVariant: "neutral" },
      ],
      liveDemoUrl:
        "https://public.tableau.com/views/Australia_Bushfire_Monitor_2023/Dashboard1",
    },
    {
      id: "brin-signal-dashboard",
      title: "BRIN Signal Analysis Dashboard",
      subtitle: "Signal processing & anomaly detection pipeline",
      category: "Streamlit App",
      filterCategories: ["Data & ML"],
      tagLabel: "Private Project",
      isPrivate: true,
      images: ["/images/brin-dashboard.png", "/images/brin-anomaly.png"],
      description:
        "Interactive seismic signal anomaly detection and exploratory analytics dashboard developed during a Data Science internship at BRIN. Processes earthquake-related infrasound and accelerometer data across three monitoring stations using Fast Fourier Transform (FFT), Isolation Forest, and K-Means Clustering to isolate over 7,600 signal anomalies with automated CSV evaluation.",
      techStack: [
        { name: "Python", colorVariant: "primary" },
        { name: "Streamlit", colorVariant: "primary" },
        { name: "Scikit-Learn", colorVariant: "neutral" },
        { name: "FFT", colorVariant: "neutral" },
        { name: "Isolation Forest", colorVariant: "neutral" },
        { name: "K-Means", colorVariant: "neutral" },
      ],
    },
    {
      id: "mini-blog-ibm",
      title: "Mini Blog IBM",
      subtitle: "Automated blog generator with IBM Granite LLM",
      category: "LLM Web Application",
      filterCategories: ["Web Development"],
      tagLabel: "Capstone Project",
      image: "/images/mini-blog-ibm.png",
      description:
        "Developed a web application that generates concise blog posts from user-provided topics using the IBM Granite foundation model via Replicate API. Features include Markdown-formatted results, a browsing history stored in LocalStorage, and responsive interfaces for desktop and mobile devices.",
      techStack: [
        { name: "Next.js", colorVariant: "primary" },
        { name: "TypeScript", colorVariant: "secondary" },
        { name: "Tailwind CSS", colorVariant: "neutral" },
        { name: "IBM Granite", colorVariant: "primary" },
        { name: "Replicate API", colorVariant: "secondary" },
        { name: "Vercel", colorVariant: "neutral" },
      ],
      liveDemoUrl: "https://mini-blog-ibm.vercel.app/",
      githubUrl: "https://github.com/SalmanFrs/Mini-Blog-IBM",
    },
    {
      id: "pothole-severity-classification",
      title: "Pothole Severity Classification",
      subtitle: "YOLOv11-based road damage detection & classification",
      category: "Computer Vision",
      filterCategories: ["Data & ML"],
      tagLabel: "Thesis Project",
      isPrivate: true,
      images: [
        "/images/pothole-interface.png",
        "/images/pothole-classification.png",
      ],
      description:
        "Developed a computer vision system for pothole detection and severity classification using YOLOv11. The project focuses on analyzing road damage images to identify potholes and classify their severity levels, supporting a more systematic approach to road damage assessment.",
      techStack: [
        { name: "Python", colorVariant: "primary" },
        { name: "YOLOv11", colorVariant: "primary" },
        { name: "Computer Vision", colorVariant: "neutral" },
        { name: "OpenCV", colorVariant: "neutral" },
        { name: "Streamlit", colorVariant: "neutral" },
      ],
    },
    {
      id: "personal-portfolio",
      title: "Personal Portfolio Website",
      subtitle:
        "A responsive portfolio for showcasing technical projects and experience",
      category: "Web Application",
      filterCategories: ["Web Development"],
      tagLabel: "Personal Project",
      images: ["/images/my-portfolio-web.png"],
      description:
        "Designed and developed a responsive personal portfolio website using React, TypeScript, Vite, and Tailwind CSS. The website showcases technical projects, professional experience, education, certifications, and technical competencies through a structured interface with interactive project cards and image carousels.",
      techStack: [
        { name: "React", colorVariant: "primary" },
        { name: "TypeScript", colorVariant: "secondary" },
        { name: "Vite", colorVariant: "neutral" },
        { name: "Tailwind CSS", colorVariant: "primary" },
        { name: "Vercel", colorVariant: "neutral" },
      ],
      liveDemoUrl: "https://salman-portfolio-web.vercel.app/",
      githubUrl: "https://github.com/SalmanFrs/my-portfolio-Web",
    },
    {
      id: "kariertrack",
      title: "KarierTrack",
      subtitle: "A full-stack career pipeline & resume A/B testing platform",
      category: "Web Application",
      filterCategories: ["Web Development"],
      tagLabel: "Personal Project",
      images: ["/images/kariertrack-dashboard.png"],
      description:
        "Developed and deployed a full-stack web application on Vercel using Next.js 16, TypeScript, Tailwind CSS v4, Prisma ORM, and PostgreSQL (Neon) for tracking multi-stage job application pipelines and evaluating resume version performance. Features an interactive drag-and-drop Kanban board, paginated table views with multi-parameter filtering, A/B testing response rate analytics, automated >14-day follow-up alerts, and a dual-mode session architecture with a self-resetting interactive recruiter demo sandbox.",
      techStack: [
        { name: "Next.js", colorVariant: "primary" },
        { name: "TypeScript", colorVariant: "secondary" },
        { name: "Tailwind CSS", colorVariant: "primary" },
        { name: "Prisma", colorVariant: "secondary" },
        { name: "PostgreSQL", colorVariant: "neutral" },
        { name: "Vercel", colorVariant: "neutral" },
      ],
      liveDemoUrl: "https://kariertrack-web.vercel.app/",
      githubUrl: "https://github.com/SalmanFrs/kariertrack",
    },
    {
      id: "image-toolkit",
      title: "Image Toolkit",
      subtitle:
        "A privacy-first, zero-backend AI image editing & optimization suite",
      category: "Web Application",
      filterCategories: ["Data & ML", "Web Development"],
      tagLabel: "Personal Project",
      images: ["/images/image-toolkit.png"],
      description:
        "Developed and deployed a privacy-first, zero-backend AI image editing web application on Vercel using Next.js 16, TypeScript, Tailwind CSS, and ONNX Runtime Web (WASM) to run deep learning models 100% locally in the browser without server uploads. Features LaMa Inpainting for interactive brush-based object removal, Real-ESRGAN (2x/4x) super-resolution upscaling with 256x256 weighted tiled inference to prevent grid seams, persistent browser Cache API model storage, interactive Before/After comparison sliders, live MM:SS processing timers, and essential tools for compression, resizing, cropping, and format conversion.",
      techStack: [
        { name: "Next.js", colorVariant: "primary" },
        { name: "TypeScript", colorVariant: "secondary" },
        { name: "Tailwind CSS", colorVariant: "primary" },
        { name: "ONNX Runtime Web", colorVariant: "secondary" },
        { name: "WebAssembly", colorVariant: "neutral" },
        { name: "Vercel", colorVariant: "neutral" },
      ],
      liveDemoUrl: "https://image-toolkit-studio.vercel.app/",
      githubUrl: "https://github.com/SalmanFrs/image-toolkit",
    },
    {
      id: "invtrack",
      title: "InvTrack",
      subtitle:
        "A full-stack multi-warehouse inventory & transfer management system",
      category: "Web Application",
      filterCategories: ["Web Development"],
      tagLabel: "Personal Project",
      images: ["/images/invtrack-dashboard.png"],
      description:
        "Developed and deployed a decoupled full-stack inventory management system on Vercel using a Laravel 13 REST API, PostgreSQL (Neon), and a React 19 + TypeScript + Vite SPA. Features branch-scoped RBAC via Laravel Sanctum and Spatie Permission (Super Admin, Warehouse Lead, Staff), concurrency-safe stock mutations with row-level locking, an immutable audit trail, an approval-driven inter-branch transfer workflow, and interactive OpenAPI documentation via Dedoc Scramble.",
      techStack: [
        { name: "Laravel", colorVariant: "primary" },
        { name: "React", colorVariant: "secondary" },
        { name: "TypeScript", colorVariant: "primary" },
        { name: "Tailwind CSS", colorVariant: "secondary" },
        { name: "PostgreSQL", colorVariant: "neutral" },
        { name: "Vercel", colorVariant: "neutral" },
      ],
      liveDemoUrl: "https://invtrack-web.vercel.app",
      githubUrl: "https://github.com/SalmanFrs/invtrack-web",
    },
  ],

  experiences: [
    {
      id: "exp-brin",
      role: "Data Science Intern",
      organization:
        "Badan Riset dan Inovasi Nasional (BRIN), Research Center for Space",
      period: "October 2025 - December 2025",
      location: "Bandung, West Java, Indonesia",
      accentColor: "primary",
      bullets: [
        "Developed an interactive web analytics dashboard using Streamlit to automate the detection and classification of earthquake-related infrasound and accelerometer signals across three BRIN monitoring stations in West Java.",
        "Applied Isolation Forest, Fast Fourier Transform (FFT), and K-Means Clustering (with Elbow Method) to isolate over 7,600 signal anomalies and distinguish main seismic shock patterns from background environmental noise.",
        "Built an automated CSV upload and analysis pipeline featuring dynamic clustering and rule-based labeling, enabling analysts to evaluate new sensor datasets without manual model retraining.",
        "Deployed the dashboard to a private Hugging Face Spaces environment to ensure data privacy and provide live interactive signal exploration for research validation.",
      ],
    },
    {
      id: "edu-degree",
      role: "Bachelor of Informatics Engineering (S.Kom.)",
      organization: "Universitas Komputer Indonesia",
      period: "October 2022 - August 2026",
      location: "Bandung, West Java, Indonesia",
      accentColor: "neutral",
      bullets: [
        'Graduated with Magna Cum Laude honors (GPA: 3.80/4.00) with a thesis titled "Road Pothole Severity Classification Based on 3D Volume Estimation Using YOLOv11 and PothRGBD Depth Map Fusion".',
        "Relevant Coursework: Data Structures & Algorithms, Clean Code & Design Patterns, Web Engineering, Database Systems, Machine Learning, Business Intelligence & Data Visualization, and Image Processing.",
      ],
    },
  ],

  certifications: [
    {
      id: "cert-6",
      issuer: "Coding Studio",
      name: "Fundamental Algoritma",
      issuedYear: "Issued October 2026",
      accentColor: "primary",
      imageUrl: "images/certifications/Fundamental Algoritma Coding Studio.png",
      credentialUrl: "https://member.codingstudio.id/certificate/O1KmWz8kca",
      credentialId: "O1KmWz8kca",
    },
    {
      id: "cert-5",
      issuer: "Google for Education",
      name: "Gemini Certified Student - University",
      issuedYear: "Issued August 2026 - Expires August 2029",
      accentColor: "secondary",
      imageUrl: "images/certifications/Gemini Certified Student University.png",
      credentialUrl:
        "https://edu.google.accredible.com/c11b3cd5-3fbc-4549-bd7f-04a687d8a5f6#acc.Om7hQC9a",
      credentialId: "192517103",
    },
    {
      id: "cert-4",
      issuer: "Badan Nasional Sertifikasi Profesi (BNSP)",
      name: "Certified Associate Data Scientist (CADS)",
      issuedYear: "Issued March 2026 - Expires March 2029",
      accentColor: "primary",
      imagesUrl: [
        "images/certifications/BNSP - Certified Associate Data Scientist 1.png",
        "images/certifications/BNSP - Certified Associate Data Scientist 2.png",
      ],
      credentialId: "TIK.317.00898 2026",
    },
    {
      id: "cert-3",
      issuer: "Universitas Komputer Indonesia (UNIKOM)",
      name: "TOEFL: Language Center UNIKOM",
      issuedYear: "Issued November 2025 - Expires November 2027",
      accentColor: "secondary",
      imageUrl: "images/certifications/TOEFL Language Center UNIKOM.png",
      credentialId: "11.25.05003",
    },
    {
      id: "cert-2",
      issuer: "IBM",
      name: "Code Generation and Optimization Using IBM Granite",
      issuedYear: "Issued September 2025",
      accentColor: "primary",
      imageUrl:
        "images/certifications/Code Generation and Optimization Using IBM Granite.png",
      credentialUrl:
        "https://www.credly.com/badges/0703e205-2714-4bc1-9790-2b7bb3c75670/public_url",
      credentialId: "0703e205-2714-4bc1-9790-2b7bb3c75670",
    },
    {
      id: "cert-1",
      issuer: "Cisco",
      name: "CCNA: Introduction to Networks",
      issuedYear: "Issued February 2024",
      accentColor: "secondary",
      imageUrl: "images/certifications/CCNA Introduction to Networks.png",
      credentialUrl:
        "https://www.credly.com/badges/b9ef9980-853f-4c8b-9d8c-4b9ea15bff2f/public_url",
      credentialId: "b9ef9980-853f-4c8b-9d8c-4b9ea15bff2f",
    },
  ],

  about: {
    heading: "Turning data into insights and ideas into applications.",
    paragraphs: [
      "I am an Informatics Engineering graduate from Universitas Komputer Indonesia with a strong interest in Data Science and Web Development. Through academic projects, personal projects, and my Data Science internship at BRIN, I have gained hands-on experience in data analysis, machine learning, signal processing, and web application development.",
      "I enjoy solving practical problems through data-driven approaches and building applications that are functional, maintainable, and user-friendly. I continuously expand my technical skills, explore new technologies, and seek opportunities to apply what I learn to real-world challenges.",
    ],
    specs: [
      { label: "DEGREE", value: "S.Kom. (Informatics Engineering)" },
      { label: "SPECIALIZATION", value: "Data Science & Web Development" },
      { label: "LANGUAGES", value: "Indonesian, English" },
      { label: "LOCATION", value: "Karawang, Indonesia" },
    ],
    strengths: [
      {
        title: "Data Science & Analytics",
        desc: "Experience with data analysis, visualization, machine learning, and signal processing through projects and research-oriented work.",
        icon: "insights",
        accentColor: "primary",
      },
      {
        title: "Web Application Development",
        desc: "Building responsive web interfaces and full-stack applications using JavaScript, TypeScript, React, Next.js, Laravel, and REST APIs.",
        icon: "code",
        accentColor: "secondary",
      },
      {
        title: "Analytical Problem Solving",
        desc: "Applying systematic analysis, algorithmic thinking, and model evaluation to address technical problems.",
        icon: "calculate",
        accentColor: "secondary",
      },
      {
        title: "Continuous Learning",
        desc: "Adapting to new tools and technologies while developing practical solutions through independent and collaborative projects.",
        icon: "school",
        accentColor: "primary",
      },
    ],
  },
};

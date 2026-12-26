import { Icons } from "@/components/icons";
import { CodeIcon, FileTextIcon, HomeIcon, NotebookIcon, PencilLine } from "lucide-react";

export const DATA = {
  name: "Joyal Jijo",
  initials: "JJ",
  url: "https://joyal-jijo.is-a.dev/",
  location: "Minneapolis, Minnesota",
  locationLink: "https://maps.google.com/?q=Minneapolis,Minnesota",
  description:
    "Software Engineer | AI Systems & Full-Stack Development | Web and React Native | Technology & Startups",
  summary:
    "Currently pursuing an [M.S. in Computer Science at the University of Minnesota](/#education). I build AI systems and full-stack products across web and mobile. Apart from coding, I enjoy traveling, meeting new people, and playing badminton.",
  avatarUrl: "/me.png",
  resumeUrl: "/Joyal_CV.pdf",
  skills: [
    {
      category: "AI / ML",
      items: [
        "PyTorch",
        "OpenCV",
        "Transformers.js",
        "WebGPU",
        "LangChain",
        "LangSmith",
        "OpenAI SDK",
        "RAG",
        "LLM",
        "VLM",
        "VectorDB",
        "Scikit-learn",
        "NumPy",
        "Pandas",
      ],
    },
    {
      category: "Full-Stack & Web",
      items: [
        "React",
        "Next.js",
        "Node.js",
        "Bun.js",
        "Express.js",
        "FastAPI",
        "Flask",
        "Tailwind CSS",
        "WebSockets",
        "Playwright",
        "React Router",
        "Redux Toolkit",
        "JWT",
        "GitHub Actions",
      ],
    },
    {
      category: "Mobile",
      items: [
        "React Native",
        "Expo",
        "Expo EAS",
        "NativeWind",
        "Deep Linking",
        "Push Notifications",
        "Firebase (Auth/FCM)",
      ],
    },
    {
      category: "Languages",
      items: ["JavaScript", "TypeScript", "Python", "Java", "C"],
    },
    {
      category: "Data & Cloud",
      items: [
        "PostgreSQL",
        "MongoDB",
        "MySQL",
        "Supabase",
        "SQLite",
        "Appwrite",
        "Firebase",
        "Prisma",
        "Docker",
        "AWS",
        "Azure",
        "GCP",
      ],
    },
  ],
  languages: [
    {
      name: "English",
      nativeName: "English",
    },
    {
      name: "Hindi",
      nativeName: "हिन्दी",
    },
    {
      name: "Malayalam",
      nativeName: "മലയാളം",
    },
    {
      name: "Spanish",
      nativeName: "Español",
      status: "Learning",
    },
  ],
  countries: [
    {
      name: "United States",
      flag: "/flags/us.svg",
      current: true,
    },
    {
      name: "India",
      flag: "/flags/in.svg",
    },
    {
      name: "Italy",
      flag: "/flags/it.svg",
    },
    {
      name: "Vatican City",
      flag: "/flags/va.svg",
    },
    {
      name: "South Korea",
      flag: "/flags/kr.svg",
    },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    // { href: "/blog", icon: NotebookIcon, label: "Blog" },
    { href: "/projects", icon: CodeIcon, label: "Projects" },
    { href: "/Joyal_CV.pdf", icon: FileTextIcon, label: "Resume" },
    // { href: "#", icon: PencilLine, label: "Notes" },
  ],
  contact: {
    email: "joyal2405@gmail.com",
    tel: "+17632888249",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/joyal-jij0",
        icon: Icons.github,

        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/joyal-jijo/",
        icon: Icons.linkedin,

        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/Joyal_Jij0",
        icon: Icons.x,

        navbar: true,
      },
      Youtube: {
        name: "Youtube",
        url: "https://www.youtube.com",
        icon: Icons.youtube,
        navbar: false,
      },
      email: {
        name: "Send Email",
        url: "#",
        icon: Icons.email,

        navbar: false,
      },
    },
  },

  work: [
    {
      company: "PixelApps (LandingHero.ai)",
      badges: [],
      href: "https://www.landinghero.ai",
      location: "Remote",
      title: "Software Engineer",
      logoUrl: "/landinghero.jpeg",
      start: "Jan 2026",
      end: "May 2026",
      description: [
        "Built an AI-powered agentic website builder and browser-based visual editor, scaling to 1,000+ active users and 700+ website deployments through natural language.",
        "Engineered a low-latency voice AI assistant supporting 600+ monthly conversation minutes while reducing response latency by 62%.",
        "Developed analytics dashboards and cost-monitoring systems, reducing LLM costs by 40%.",
      ],
    },
    {
      company: "Ukumi (Acquired by Montage)",
      badges: [],
      href: "https://montage.app",
      location: "Remote",
      title: "AI Research Intern",
      logoUrl: "/ukumi.jpeg",
      start: "Jan 2025",
      end: "Feb 2025",
      description: [
        "Redesigned the podcast-editing interface with an intuitive, non-timeline workflow, reducing onboarding friction.",
        "Productionized on-device AI inference with Transformers.js and WebGPU, eliminating a third-party API and reducing inference costs to $0.",
      ],
    },
    {
      company: "CliqueRaft",
      href: "https://www.cliqueraft.com/",
      badges: [],
      location: "Remote",
      title: "React Native Intern",
      logoUrl: "/cliqueraft.svg",
      start: "Aug 2024",
      end: "Nov 2024",
      description: [
        "Delivered a cross-platform iOS/Android app and RESTful backend handling authentication, real-time chat (WebSockets), and push notifications.",
        "Implemented a dual-database architecture using PostgreSQL for structured auth/transactions and MongoDB for flexible chat payloads.",
        "Integrated Firebase Auth and FCM for OTP login, deep links, and foreground/background push notifications.",
      ],
    },
    // {
    //   company: "Nvidia",
    //   href: "https://nvidia.com/",
    //   badges: [],
    //   location: "Santa Clara, CA",
    //   title: "Software Engineer",
    //   logoUrl: "/nvidia.png",
    //   start: "January 2020",
    //   end: "April 2020",
    //   description:
    //     "Architected and wrote the entire MVP of the GeForce Now Cloud Gaming internal admin and A/B testing dashboard using React, Redux, TypeScript, and Python.",
    // },
    // {
    //   company: "Splunk",
    //   href: "https://splunk.com",
    //   badges: [],
    //   location: "San Jose, CA",
    //   title: "Software Engineer",
    //   logoUrl: "/splunk.svg",
    //   start: "January 2019",
    //   end: "April 2019",
    //   description:
    //     "Co-developed a prototype iOS app with another intern in Swift for the new Splunk Phantom security orchestration product (later publicly demoed and launched at .conf annual conference in Las Vegas). Implemented a realtime service for the iOS app in Django (Python) and C++; serialized data using protobufs transmitted over gRPC resulting in an approximate 500% increase in data throughput.",
    // },
    // {
    //   company: "Lime",
    //   href: "https://li.me/",
    //   badges: [],
    //   location: "San Francisco, CA",
    //   title: "Software Engineer",
    //   logoUrl: "/lime.svg",
    //   start: "January 2018",
    //   end: "April 2018",
    //   description:
    //     "Proposed and implemented an internal ruby API for sending/receiving commands to scooters over LTE networks. Developed a fully automated bike firmware update system to handle asynchronous firmware updates of over 100,000+ scooters worldwide, and provide progress reports in real-time using React, Ruby on Rails, PostgreSQL and AWS EC2 saving hundreds of developer hours.",
    // },
    // {
    //   company: "Mitre Media",
    //   href: "https://mitremedia.com/",
    //   badges: [],
    //   location: "Toronto, ON",
    //   title: "Software Engineer",
    //   logoUrl: "/mitremedia.png",
    //   start: "May 2017",
    //   end: "August 2017",
    //   description:
    //     "Designed and implemented a robust password encryption and browser cookie storage system in Ruby on Rails. Leveraged the Yahoo finance API to develop the dividend.com equity screener",
    // },
  ],
  education: [
    {
      school: "University of Minnesota, Twin Cities",
      href: "https://cse.umn.edu/",
      degree: "Master of Science in Computer Science",
      logoUrl: "/umn.jpeg",
      start: "2026",
      end: "Expected May 2028",
    },
    {
      school: "Maharaja Agrasen Institute of Technology",
      href: "https://mait.ac.in",
      degree:
        "B.Tech in Artificial Intelligence and Data Science (GGSIPU) · GPA: 3.4",
      logoUrl: "/mait.png",
      start: "2022",
      end: "2026",
    },
  ],
  projects: [
    {
      title: "Fantastic Robo",
      href: "https://github.com/joyal-jij0/fantastic-robo",
      dates: "August 2025",
      active: true,
      description: [
        "Led a team of 5 developers to build a RAG backend supporting 6+ formats (PDF, DOCX, XLSX, PPTX, images, emails) and 500+ pages using hybrid HNSW vector search + BM25.",
        "Engineered 3 autonomous AI agents: Playwright browser automation, guarded code generation with GitHub commits, and autonomous terminal execution.",
        "Awarded the Larry Page Award for Best Innovation at Bajaj HackRx 6.0.",
      ],
      technologies: [
        "Python",
        "FastAPI",
        "TypeScript",
        "Bun",
        "OpenAI SDK",
        "Playwright",
        "HNSW",
        "LangSmith",
        "Azure",
        "Docker",
        "GitHub Actions",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/joyal-jij0/fantastic-robo",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/fantastic-robo.jpg",
      video: "",
    },
    {
      title: "Game Sense",
      href: "https://github.com/joyal-jij0/gameSense",
      dates: "September 2024",
      active: true,
      description: [
        "Computer vision pipeline detecting players, ball, and court keypoints in tennis matches for real-time tracking and event analysis.",
        "Tracks shot/player speeds, rallies, and shot classification (forehand/backhand) with a live top-down mini-court overlay.",
        "Adobe Gensolve National Finalist (Top 6).",
      ],
      technologies: [
        "Python",
        "OpenCV",
        "YOLOv5",
        "PyTorch",
        "TensorFlow",
        "ResNet-50",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/joyal-jij0/gameSense",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/gamesense.jpg",
      video: "",
    },
    {
      title: "Zypher (CSI Chapter MAIT)",
      href: "https://github.com/joyal-jij0/csi-m1",
      dates: "November 2024 - October 2025",
      active: true,
      description: [
        "Led a team of 7 developers to ship the official Android app, Next.js website, and Node/Express backend for CSI MAIT.",
        "Built campus event registrations, schedules, and real-time audience voting powered by Server-Sent Events (SSE).",
        "Live quiz platform served 250+ participants during the campus fest.",
      ],
      technologies: [
        "React Native",
        "Expo",
        "Next.js",
        "TypeScript",
        "Express",
        "PostgreSQL",
        "MongoDB",
        "Prisma",
        "Firebase",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/joyal-jij0/csi-m1",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/zypher.jpg",
      video: "",
    },
    {
      title: "Self-Driving Car",
      href: "https://github.com/joyal-jij0/Self_Driving_Car",
      dates: "April 2026",
      active: true,
      description: [
        "Modular perception stack predicting steering angle from dashcam frames using a custom CNN inspired by NVIDIA's end-to-end driving paper.",
        "Combines classical OpenCV lane detection (Canny + Hough Transform + EMA smoothing) with YOLOv11s-seg object segmentation.",
      ],
      technologies: [
        "Python",
        "PyTorch",
        "OpenCV",
        "YOLOv11",
        "Jupyter",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/joyal-jij0/Self_Driving_Car",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/self-driving-car.jpg",
      video: "",
    },
    {
      title: "Krishi Sahayak AI",
      href: "https://github.com/joyal-jij0/pragati",
      dates: "May 2025",
      active: true,
      description: [
        "Multilingual farmer support platform with hyperlocal weather forecasts, crop pest detection, AI credit scoring, and FPO management tools.",
        "Built for Pragati AI for Impact Hackathon (Meta / The/Nudge Institute) — selected Top 26 nationally.",
      ],
      technologies: [
        "Next.js",
        "FastAPI",
        "Python",
        "TypeScript",
        "LSTM",
        "CNN",
        "Docker",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/joyal-jij0/pragati",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/krishi-sahayak.jpg",
      video: "",
    },
    {
      title: "Data Chat",
      href: "https://github.com/joyal-jij0/kearney",
      dates: "October 2025",
      active: true,
      description: [
        "Turns uploaded CSV and Excel files into a chat-ready SQLite knowledge base with automated data cleaning.",
        "LLM answers natural-language questions using schema-aware, read-only SQL tool calls.",
      ],
      technologies: [
        "React",
        "TypeScript",
        "FastAPI",
        "SQLite",
        "Pandas",
        "OpenRouter",
        "Bun",
        "Docker",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/joyal-jij0/kearney",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/kearney-data-chat.jpg",
      video: "",
    },
  ],
  hackathons: [
    {
      title: "Adobe Gensolve",
      dates: "13 Sept 2024",
      location: "Noida, India",
      description: [
        "Built an end-to-end ML and computer vision system analyzing tennis matches with real-time player, ball, and court tracking.",
        "Implemented with OpenCV, YOLOv5, PyTorch, and ResNet-50.",
      ],
      image:
        "https://res.cloudinary.com/dfhj4i9hd/image/upload/v1733122311/iyt724zaqcfzurbnhbwp.png",
      win: "National Finalist · Top 6",
      links: [
        {
          title: "Repo",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/joyal-jij0/gameSense",
        },
      ],
    },
    {
      title: "BAJAJ HackRx 6.0",
      dates: "23 Aug 2025",
      location: "Bengaluru, India",
      description: [
        "Built a RAG document system for 6+ formats (PDF, DOCX, XLSX, PPTX, images, emails) with hybrid HNSW + BM25 retrieval across 500+ pages.",
        "Engineered browser automation for search/navigation/forms plus a guarded coding agent that tests, commits, and opens PRs behind CI gating.",
      ],
      image:
        "https://res.cloudinary.com/dfhj4i9hd/image/upload/v1790482983/bajaj_nucz3w.jpg",
      win: "3rd Runner Up · Larry Page Award for Best Innovation",
      links: [
        {
          title: "Repo",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/HackRx-6/Squirtle-Squad",
        },
      ],
    },
    {
      title: "Pragati AI for Impact Hackathon | The /Nudge Institute | Meta",
      dates: "May 2025",
      location: "Bengaluru / Gurugram, India",
      description: [
        "Built Krishi Sahayak AI, a multilingual platform giving Indian farmers hyperlocal weather forecasts, instant pest/disease detection, AI credit scoring, and FPO management.",
      ],
      image:
        "https://res.cloudinary.com/dfhj4i9hd/image/upload/v1752000973/Screenshot_2025-07-09_at_12.23.33_AM_xpzk8j.png",
      win: "Top 26 Nationally",
      links: [
        {
          title: "Repo",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/joyal-jij0/pragati",
        },
      ],
    },
    {
      title: "BitByBit, Cognizance",
      dates: "March 2025",
      location: "IIT Roorkee",
      description: [
        "Built a freelance platform enabling safer milestone-based payments where funds release as each deliverable is approved.",
      ],
      image:
        "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACoAAAAnCAYAAAB5XdqFAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAVISURBVHgBzVhbUttIFD3dNlTyFWcFESsY+JuaCYy8g7ACyAqAFWCvALICzApsVmBhp2bmD7MCKyuI/4bBlnrOVbdANrIkbFcmp6pLVr90+va9p29b4QfCwG/MMNsF9CcF866O4eeqYxV+AKb46As5DRzxteGqJzUM3ledI5eorFwhmGBNPOK3XY3ahYLy89o19Puq36nnVUaIuhEOPAMTGqhbbtMoRhRu488RKiLCx3NSaRX1mQIeH5XmzCVKC8j2eHyywJeaGruS/CSCbm4jGBWT3L/imGOUQCPyqhLV+dVqme80UAJryXKSgthatBKWEDXfsZTIQ+JTxpjdF6Pge2XbnYXsWNW+uVtP35yoJYJQw5vUqhck6/EZKKUSmYkQt8pkxAD0eQQxdLCFIMA6RLnWb8sGLPiV/N61BHwvRnyE5RQ7MWrXryE3/90cxIzyZQMyfvUt+6RS+Hn9aT0qhm7WKO5CUnYhz21WIqoKiHLAL+5nqn+hG/VpsS8X9UVjsFc3/RHJnbOMWS1lM0S38DXIEJmDeiY0mids3s33NGd1c9siuQu+SHC28IooX0R9WYO1Bs5zmhr2SESP5SqtVNA7SaggCcbPNTMI+fPOkZPF3MMuTuoDbIpoHfrSMDhMjhVqUOeM9CatFeBJW80H19wmSWHcZbmWBbFvkI79B796WAGFaiJnNU+kPnKEnhHerJuh/DwSeeKpZSSyJWi4AF/IieV5BPO8xx90GfFLb2EaWtiMOPCGmVQPqxJNydZR7y5algEXaAzFqi2SasU4uPsXj4dv8Xf4iP1TWv0Er/NJjntsyvi8Rl02WhIR+l9TiGXraSlfCAlJeZ/BXKcf2cbwkpnRnoE+NHb7q8DbxvZY5sxrLLUoLdYgmYkls3+s6Z8Z605ohb1lVkjHusPgmB/L9fmXiFs1fG1na0otSnRF/1iO6Ucd6uJO1lK0Qj8vQMRl0O40OK4L0/eZJLdkZ6pZWLdm+H3ulCu0qIg0rP6lCFk6LDe0VKKjU/i+QtSooRZkk2CxokF0pczgkK9pQB7KuJydyQNTylkzzYHniMrkD3hAupXuqDtGkpM+nUhZ0iNHuuPGU2MfvXRyqwRxS5uhWPHOkZXga9uFxP0SsqH4uhhgjugMBx3rR6ZHwb/ZQq2XWkn8Dfboa7gi9SN+NBQZEgnilp2Kz74xf03ENy3ROSnru0+dsf2yGllzSck7U1lrcsJxTs+Ru5LcZyupAh8y2piK/pk2g16yINVkKhd/d31TKevAXvAETdHaIq22vHBbx8B/IkodHFeLyHzIkbuFwakj05mqJm+Z8d1ze2JVcYmxIxWy7FnLiySpi8x0E853zaDtpNeeJOrFudchKamcIykaKBYbubz1Ce7YFXf5wnLrnq5teOl0OmRp0y93ZL7s3UxVdOoiXHPiU0qQWEkseE9C/hQHFH2cZDsWXY/LruhaEt7VSZoz6uOxI5n6WceSkuCaxxTRp2Uzld3vtRVxvSOpmbFbUk6P/ahxe7Jl7t4kJOUZilTZS97L5NgF30qo2wmCENYSyUcifoTuIJHm4TkaQ7miRJSst7Z/KlkpSUFyyYsTy708S9SL5PqVROcnS0hI6ZUNTs5xY25gfbEtciO+xkWeGGwWdawJkpNon6RZVIwZSWsvr68puN2WfgcbRMGhkUBuo6telzdGtILMhVSIHayIKmleKZxfdotkLoJpYw1shKjVQFOkg/zLctjBGtgIUQH/mDxUS/5ClLsQ1sQGiUrOqIVsuNDUXnZV+V9hI/9gLLlojP0ufmY4sncSZNgQ/gPsBGkPIQPkjQAAAABJRU5ErkJggg==",
      win: "1st Runner Up",
      links: [
        {
          title: "Repo",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/joyal-jij0/bitbybit",
        },
      ],
    },
    {
      title: "InnovateX",
      dates: "Aug 2024",
      location: "MAIT, New Delhi",
      description: [
        "Developed a mobile app allowing teachers to mark attendance from a single classroom photo using real-time face recognition.",
      ],
      icon: "public",
      image:
        "https://res.cloudinary.com/dfhj4i9hd/image/upload/v1752002059/mait_itkfyn.webp",
      win: "Most Innovative Project",
      links: [
        {
          title: "Repo",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/joyal-jij0/attendease",
        },
      ],
    },
  ],
} as const;

import { Icons } from "@/components/icons";
import { CodeIcon, HomeIcon, NotebookIcon, PencilLine } from "lucide-react";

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
  skills: [
    {
      category: "AI / ML",
      items: [
        "PyTorch",
        "TensorFlow",
        "OpenCV",
        "Transformers.js",
        "LangChain",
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
        "React Router",
        "Redux Toolkit",
        "Auth.js",
        "JWT",
      ],
    },
    {
      category: "Mobile",
      items: ["React Native", "Expo", "NativeWind", "Firebase", "Appwrite"],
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
    {
      name: "United States",
      flag: "/flags/us.svg",
    },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    // { href: "/blog", icon: NotebookIcon, label: "Blog" },
    { href: "/projects", icon: CodeIcon, label: "Projects" },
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
      company: "Landinghero",
      badges: [],
      href: "https://www.landinghero.ai",
      location: "Remote",
      title: "Software Engineer",
      logoUrl: "/landinghero.jpeg",
      start: "Jan 2026",
      end: "May 2026",
      description: 
      "Built AI-powered website creation tools, including a visual editor and voice assistant, helping scale the platform to 1,000+ users and 700+ website deployments"
    },
    {
      company: "Ukumi",
      badges: [],
      href: "https://www.ukumi.ai/",
      location: "Remote",
      title: "Research Intern",
      logoUrl: "/ukumi.jpeg",
      start: "Jan 2025",
      end: "Feb 2025",
      description:
        "Built AI-powered video editing experiences and productionized on-device inference with Transformers.js, eliminating a third-party API and reducing inference costs to $0"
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
      description:
        "Built a cross-platform mobile app and scalable backend with real-time chat, authentication, push notifications, and PostgreSQL/MongoDB integration"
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
      degree:
        "Master of Science in Computer Science",
      logoUrl: "/umn.jpeg",
      start: "2026",
      end: "present",
    },
    {
      school: "Maharaja Agrasen Institute of Technology",
      href: "https://mait.ac.in",
      degree:
        "Bachelor's of Technology in Artificial Intelligence and Data Science (B.Tech)",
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
      description:
        "AI document system built for Bajaj HackRx. Ingests PDF, DOCX, XLSX, PPTX, images, and email, then answers questions with OCR, vector search, tool calling, and streaming LLM responses. Won the Larry Page Award for Best Innovation.",
      technologies: [
        "TypeScript",
        "Bun",
        "Elysia",
        "LangChain",
        "HNSW",
        "Mistral OCR",
        "Python",
        "Docker",
        "Sentry",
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
      description:
        "Computer vision pipeline that detects players, the ball, and the court in tennis matches, then tracks movement and events for real-time analysis. Built for Adobe Gensolve, where the team finished as a national finalist.",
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
      title: "Zypher",
      href: "https://github.com/joyal-jij0/csi-m1",
      dates: "November 2024 - October 2025",
      active: true,
      description:
        "Cross-platform mobile app for the CSI chapter at MAIT, with authentication, events, profiles, push notifications, and a PostgreSQL backend. Shipped as a production React Native and Expo client with an Express API.",
      technologies: [
        "React Native",
        "Expo",
        "TypeScript",
        "Express",
        "PostgreSQL",
        "Prisma",
        "Firebase",
        "Redux Toolkit",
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
      description:
        "Modular perception stack that predicts steering angle from dashcam frames, detects lane lines, and segments road objects with YOLOv11. Combines a custom deep learning model with classical OpenCV lane tracking.",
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
      description:
        "Farmer support platform with hyperlocal weather forecasts, crop pest detection, credit scoring, and FPO tools. Built for the Pragati AI for Impact Hackathon and selected in the top 26 nationally.",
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
      title: "Kearney Data Chat",
      href: "https://github.com/joyal-jij0/kearney",
      dates: "October 2025",
      active: true,
      description:
        "Turns CSV and Excel files into a chat-ready knowledge base. Uploads are cleaned into SQLite, then an LLM answers questions with schema-aware, read-only SQL tools.",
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
      title: "Adobe Gensolve National Finalist (Top - 6) ",
      dates: "13 Sept 2024",
      location: "Noida, India",
      description:
        "Built a fully integrated Machine Learning and Computer Vision System to analyze tennis matches, providing real-time player, and ball tracking, as well as event analysis. Implemented OpenCV, TensorFlow, YOLOV5, PyTorch, ResNet-50",
      image:
        "https://res.cloudinary.com/dfhj4i9hd/image/upload/v1733122311/iyt724zaqcfzurbnhbwp.png",
      win: "Natinal Finalist",
      links: [
        {
          title: "Repo",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/joyal-jij0/gameSense",
        },
      ],
    },
    {
      title: "BAJAJ HackRX 6.0", 
      dates: "23 Aug 2025", 
      location: "Bangaluru, India",
      description: "Build a RAG document system for 6+ formats (PDF, DOCX, XLSX, PPTX, images, emails) with Browser automation for search, navigation, forms, and data capture; use an LLM to write and edit code, run sandbox checks, and auto-deploy to GitHub (auto-commit and PR) behind CI gating.", 
      image: "https://res.cloudinary.com/dfhj4i9hd/image/upload/v1790482983/bajaj_nucz3w.jpg",
      win: "Larry Page Award for Best Innovation", 
      links: [
        {
          title: "Repo",
          icon: <Icons.github className="h-4 w-4"/>,
          href: "https://github.com/HackRx-6/Squirtle-Squad"
        }
      ]
    },
    {
      title: "Top 26 Pragati AI for Impact Hackathon | The /Nudge Institute | Meta",
      dates: "May 2025",
      location: "Bengaluru/Gurugram",
      description:
        "Built Krishi Sahayak AI a smart platform that gives Indian farmers hyperlocal weather forecasts, instant pest detection, easy credit access, and more, all in one multilingual app. Delivers hyperlocal weather forecasts, instant pest and disease detection, AI-driven credit scoring, and easy FPO management.",
      image:
        "https://res.cloudinary.com/dfhj4i9hd/image/upload/v1752000973/Screenshot_2025-07-09_at_12.23.33_AM_xpzk8j.png",
        win: "Top 25",
      links: [
        {
          title: "Repo",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/joyal-jij0/pragati",
        },
      ],
    },
    {
      title: "First Runner Up BitByBit, Cognizance",
      dates: "March, 2025",
      location: "IIT Roorkee",
      description:
        "Built a freelance platform designed to make project payments smoother and safer through a milestone-based process. Clients and freelancers can break work into manageable chunks, with payments released as each milestone is completed ensuring trust, transparency, and a hassle-free experience for everyone involved.",
      image:
        "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACoAAAAnCAYAAAB5XdqFAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAVISURBVHgBzVhbUttIFD3dNlTyFWcFESsY+JuaCYy8g7ACyAqAFWCvALICzApsVmBhp2bmD7MCKyuI/4bBlnrOVbdANrIkbFcmp6pLVr90+va9p29b4QfCwG/MMNsF9CcF866O4eeqYxV+AKb46As5DRzxteGqJzUM3ledI5eorFwhmGBNPOK3XY3ahYLy89o19Puq36nnVUaIuhEOPAMTGqhbbtMoRhRu488RKiLCx3NSaRX1mQIeH5XmzCVKC8j2eHyywJeaGruS/CSCbm4jGBWT3L/imGOUQCPyqhLV+dVqme80UAJryXKSgthatBKWEDXfsZTIQ+JTxpjdF6Pge2XbnYXsWNW+uVtP35yoJYJQw5vUqhck6/EZKKUSmYkQt8pkxAD0eQQxdLCFIMA6RLnWb8sGLPiV/N61BHwvRnyE5RQ7MWrXryE3/90cxIzyZQMyfvUt+6RS+Hn9aT0qhm7WKO5CUnYhz21WIqoKiHLAL+5nqn+hG/VpsS8X9UVjsFc3/RHJnbOMWS1lM0S38DXIEJmDeiY0mids3s33NGd1c9siuQu+SHC28IooX0R9WYO1Bs5zmhr2SESP5SqtVNA7SaggCcbPNTMI+fPOkZPF3MMuTuoDbIpoHfrSMDhMjhVqUOeM9CatFeBJW80H19wmSWHcZbmWBbFvkI79B796WAGFaiJnNU+kPnKEnhHerJuh/DwSeeKpZSSyJWi4AF/IieV5BPO8xx90GfFLb2EaWtiMOPCGmVQPqxJNydZR7y5algEXaAzFqi2SasU4uPsXj4dv8Xf4iP1TWv0Er/NJjntsyvi8Rl02WhIR+l9TiGXraSlfCAlJeZ/BXKcf2cbwkpnRnoE+NHb7q8DbxvZY5sxrLLUoLdYgmYkls3+s6Z8Z605ohb1lVkjHusPgmB/L9fmXiFs1fG1na0otSnRF/1iO6Ucd6uJO1lK0Qj8vQMRl0O40OK4L0/eZJLdkZ6pZWLdm+H3ulCu0qIg0rP6lCFk6LDe0VKKjU/i+QtSooRZkk2CxokF0pczgkK9pQB7KuJydyQNTylkzzYHniMrkD3hAupXuqDtGkpM+nUhZ0iNHuuPGU2MfvXRyqwRxS5uhWPHOkZXga9uFxP0SsqH4uhhgjugMBx3rR6ZHwb/ZQq2XWkn8Dfboa7gi9SN+NBQZEgnilp2Kz74xf03ENy3ROSnru0+dsf2yGllzSck7U1lrcsJxTs+Ru5LcZyupAh8y2piK/pk2g16yINVkKhd/d31TKevAXvAETdHaIq22vHBbx8B/IkodHFeLyHzIkbuFwakj05mqJm+Z8d1ze2JVcYmxIxWy7FnLiySpi8x0E853zaDtpNeeJOrFudchKamcIykaKBYbubz1Ce7YFXf5wnLrnq5teOl0OmRp0y93ZL7s3UxVdOoiXHPiU0qQWEkseE9C/hQHFH2cZDsWXY/LruhaEt7VSZoz6uOxI5n6WceSkuCaxxTRp2Uzld3vtRVxvSOpmbFbUk6P/ahxe7Jl7t4kJOUZilTZS97L5NgF30qo2wmCENYSyUcifoTuIJHm4TkaQ7miRJSst7Z/KlkpSUFyyYsTy708S9SL5PqVROcnS0hI6ZUNTs5xY25gfbEtciO+xkWeGGwWdawJkpNon6RZVIwZSWsvr68puN2WfgcbRMGhkUBuo6telzdGtILMhVSIHayIKmleKZxfdotkLoJpYw1shKjVQFOkg/zLctjBGtgIUQH/mDxUS/5ClLsQ1sQGiUrOqIVsuNDUXnZV+V9hI/9gLLlojP0ufmY4sncSZNgQ/gPsBGkPIQPkjQAAAABJRU5ErkJggg==",
      links: [
        {
          title: "Repo",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/joyal-jij0/bitbybit",
        },
      ],
    },
    {
      title: "Most Innovative Project, InnovateX",
      dates: "Aug, 2024",
      location: "MAIT, New Delhi",
      description:
        "Developed a mobile application which lets teachers mark attendance with just a classroom photo. Powered by Python’s face_recognition library, it matches faces in real-time and takes the paperwork out of roll call so Teachers can spend less time counting heads and more time teaching.",
      icon: "public",
      image:
        "https://res.cloudinary.com/dfhj4i9hd/image/upload/v1752002059/mait_itkfyn.webp",
      links: [
        {
          title: "Repo",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/joyal-jij0/attendease",
        },
      ],
    },
    // {
    //   title: "DeveloperWeek Hackathon",
    //   dates: "February 3rd - 4th, 2018",
    //   location: "San Francisco, California",
    //   description:
    //     "Developed a web application which aggregates social media data regarding cryptocurrencies and predicts future prices.",
    //   image:
    //     "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/developer-week.jpg",
    //   links: [
    //     {
    //       title: "Github",
    //       icon: <Icons.github className="h-4 w-4" />,
    //       href: "https://github.com/cryptotrends/cryptotrends",
    //     },
    //   ],
    // },
    // {
    //   title: "HackDavis",
    //   dates: "January 20th - 21st, 2018",
    //   location: "Davis, California",
    //   description:
    //     "Developed a mobile application which allocates a daily carbon emission allowance to users to move towards a sustainable environment.",
    //   image:
    //     "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-davis.png",
    //   win: "Best Data Hack",
    //   mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2018/white.svg",
    //   links: [
    //     {
    //       title: "Devpost",
    //       icon: <Icons.globe className="h-4 w-4" />,
    //       href: "https://devpost.com/software/my6footprint",
    //     },
    //     {
    //       title: "ML",
    //       icon: <Icons.github className="h-4 w-4" />,
    //       href: "https://github.com/Wallet6/my6footprint-machine-learning",
    //     },
    //     {
    //       title: "iOS",
    //       icon: <Icons.github className="h-4 w-4" />,
    //       href: "https://github.com/Wallet6/CarbonWallet",
    //     },
    //     {
    //       title: "Server",
    //       icon: <Icons.github className="h-4 w-4" />,
    //       href: "https://github.com/Wallet6/wallet6-server",
    //     },
    //   ],
    // },
    // // {
    // //   title: "ETH Waterloo",
    // //   dates: "October 13th - 15th, 2017",
    // //   location: "Waterloo, Ontario",
    // //   description:
    // //     "Developed a blockchain application for doctors and pharmacists to perform trustless transactions and prevent overdosage in patients.",
    // //   image:
    // //     "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/eth-waterloo.png",
    // //   links: [
    // //     {
    // //       title: "Organization",
    // //       icon: <Icons.github className="h-4 w-4" />,
    // //       href: "https://github.com/ethdocnet",
    // //     },
    // //   ],
    // // },
    // // {
    // //   title: "Hack The North",
    // //   dates: "September 15th - 17th, 2017",
    // //   location: "Waterloo, Ontario",
    // //   description:
    // //     "Developed a virtual reality application allowing users to see themselves in third person.",
    // //   image:
    // //     "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-the-north.png",
    // //   mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2017/white.svg",
    // //   links: [
    // //     {
    // //       title: "Streamer Source",
    // //       icon: <Icons.github className="h-4 w-4" />,
    // //       href: "https://github.com/justinmichaud/htn2017",
    // //     },
    // //     {
    // //       title: "Client Source",
    // //       icon: <Icons.github className="h-4 w-4" />,
    // //       href: "https://github.com/dillionverma/RTSPClient",
    // //     },
    // //   ],
    // // },
    // // {
    // //   title: "Hack The 6ix",
    // //   dates: "August 26th - 27th, 2017",
    // //   location: "Toronto, Ontario",
    // //   description:
    //     "Developed an open platform for people shipping items to same place to combine shipping costs and save money.",
    //   image:
    //     "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-the-6ix.jpg",
    //   mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2017/white.svg",
    //   links: [
    //     {
    //       title: "Source",
    //       icon: <Icons.github className="h-4 w-4" />,
    //       href: "https://github.com/ShareShip/ShareShip",
    //     },
    //     {
    //       title: "Site",
    //       icon: <Icons.globe className="h-4 w-4" />,
    //       href: "https://share-ship.herokuapp.com/",
    //     },
    //   ],
    // },
    // {
    //   title: "Stupid Hack Toronto",
    //   dates: "July 23rd, 2017",
    //   location: "Toronto, Ontario",
    //   description:
    //     "Developed a chrome extension which tracks which facebook profiles you have visited and immediately texts your girlfriend if you visited another girls page.",
    //   image:
    //     "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/stupid-hackathon.png",
    //   links: [
    //     {
    //       title: "Source",
    //       icon: <Icons.github className="h-4 w-4" />,
    //       href: "https://github.com/nsagirlfriend/nsagirlfriend",
    //     },
    //   ],
    // },
    // {
    //   title: "Global AI Hackathon - Toronto",
    //   dates: "June 23rd - 25th, 2017",
    //   location: "Toronto, Ontario",
    //   description:
    //     "Developed a python library which can be imported to any python game and change difficulty of the game based on real time emotion of player. Uses OpenCV and webcam for facial recognition, and a custom Machine Learning Model trained on a [Kaggle Emotion Dataset](https://www.kaggle.com/c/challenges-in-representation-learning-facial-expression-recognition-challenge/leaderboard) using [Tensorflow](https://www.tensorflow.org/Tensorflow) and [Keras](https://keras.io/). This project recieved 1st place prize at the Global AI Hackathon - Toronto and was also invited to demo at [NextAI Canada](https://www.nextcanada.com/next-ai).",
    //   image:
    //     "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/global-ai-hackathon.jpg",
    //   win: "1st Place Winner",
    //   links: [
    //     {
    //       title: "Article",
    //       icon: <Icons.globe className="h-4 w-4" />,
    //       href: "https://syncedreview.com/2017/06/26/global-ai-hackathon-in-toronto/",
    //     },
    //     {
    //       title: "Source",
    //       icon: <Icons.github className="h-4 w-4" />,
    //       href: "https://github.com/TinySamosas/",
    //     },
    //   ],
    // },
    // {
    //   title: "McGill AI for Social Innovation Hackathon",
    //   dates: "June 17th - 18th, 2017",
    //   location: "Montreal, Quebec",
    //   description:
    //     "Developed realtime facial microexpression analyzer using AI",
    //   image:
    //     "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/ai-for-social-good.jpg",
    //   links: [],
    // },
    // {
    //   title: "Open Source Circular Economy Days Hackathon",
    //   dates: "June 10th, 2017",
    //   location: "Toronto, Ontario",
    //   description:
    //     "Developed a custom admin interface for food waste startup <a href='http://genecis.co/'>Genecis</a> to manage their data and provide analytics.",
    //   image:
    //     "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/open-source-circular-economy-days.jpg",
    //   win: "1st Place Winner",
    //   links: [
    //     {
    //       title: "Source",
    //       icon: <Icons.github className="h-4 w-4" />,
    //       href: "https://github.com/dillionverma/genecis",
    //     },
    //   ],
    // },
    // {
    //   title: "Make School's Student App Competition 2017",
    //   dates: "May 19th - 21st, 2017",
    //   location: "International",
    //   description: "Improved PocketDoc and submitted to online competition",
    //   image:
    //     "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/make-school-hackathon.png",
    //   win: "Top 10 Finalist | Honourable Mention",
    //   links: [
    //     {
    //       title: "Medium Article",
    //       icon: <Icons.globe className="h-4 w-4" />,
    //       href: "https://medium.com/make-school/the-winners-of-make-schools-student-app-competition-2017-a6b0e72f190a",
    //     },
    //     {
    //       title: "Devpost",
    //       icon: <Icons.globe className="h-4 w-4" />,
    //       href: "https://devpost.com/software/pocketdoc-react-native",
    //     },
    //     {
    //       title: "YouTube",
    //       icon: <Icons.youtube className="h-4 w-4" />,
    //       href: "https://www.youtube.com/watch?v=XwFdn5Rmx68",
    //     },
    //     {
    //       title: "Source",
    //       icon: <Icons.github className="h-4 w-4" />,
    //       href: "https://github.com/dillionverma/pocketdoc-react-native",
    //     },
    //   ],
    // },
    // {
    //   title: "HackMining",
    //   dates: "May 12th - 14th, 2017",
    //   location: "Toronto, Ontario",
    //   description: "Developed neural network to optimize a mining process",
    //   image:
    //     "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-mining.png",
    //   links: [],
    // },
    // {
    //   title: "Waterloo Equithon",
    //   dates: "May 5th - 7th, 2017",
    //   location: "Waterloo, Ontario",
    //   description:
    //     "Developed Pocketdoc, an app in which you take a picture of a physical wound, and the app returns common solutions or cures to the injuries or diseases.",
    //   image:
    //     "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/waterloo-equithon.png",
    //   links: [
    //     {
    //       title: "Devpost",
    //       icon: <Icons.globe className="h-4 w-4" />,
    //       href: "https://devpost.com/software/pocketdoc-react-native",
    //     },
    //     {
    //       title: "YouTube",
    //       icon: <Icons.youtube className="h-4 w-4" />,
    //       href: "https://www.youtube.com/watch?v=XwFdn5Rmx68",
    //     },
    //     {
    //       title: "Source",
    //       icon: <Icons.github className="h-4 w-4" />,
    //       href: "https://github.com/dillionverma/pocketdoc-react-native",
    //     },
    //   ],
    // },
    // {
    //   title: "SpaceApps Waterloo",
    //   dates: "April 28th - 30th, 2017",
    //   location: "Waterloo, Ontario",
    //   description:
    //     "Developed Earthwatch, a web application which allows users in a plane to virtually see important points of interest about the world below them. They can even choose to fly away from their route and then fly back if they choose. Special thanks to CesiumJS for providing open source world and plane models.",
    //   image:
    //     "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/space-apps.png",
    //   links: [
    //     {
    //       title: "Source",
    //       icon: <Icons.github className="h-4 w-4" />,
    //       href: "https://github.com/dillionverma/earthwatch",
    //     },
    //   ],
    // },
    // {
    //   title: "MHacks 9",
    //   dates: "March 24th - 26th, 2017",
    //   location: "Ann Arbor, Michigan",
    //   description:
    //     "Developed Super Graphic Air Traffic, a VR website made to introduce people to the world of air traffic controlling. This project was built completely using THREE.js as well as a node backend server.",
    //   image:
    //     "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/mhacks-9.png",
    //   mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2017/white.svg",
    //   links: [
    //     {
    //       title: "Source",
    //       icon: <Icons.github className="h-4 w-4" />,
    //       href: "https://github.com/dillionverma/threejs-planes",
    //     },
    //   ],
    // },
    // {
    //   title: "StartHacks I",
    //   dates: "March 4th - 5th, 2017",
    //   location: "Waterloo, Ontario",
    //   description:
    //     "Developed at StartHacks 2017, Recipic is a mobile app which allows you to take pictures of ingredients around your house, and it will recognize those ingredients using ClarifAI image recognition API and return possible recipes to make. Recipic recieved 1st place at the hackathon for best pitch and hack.",
    //   image:
    //     "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/starthacks.png",
    //   win: "1st Place Winner",
    //   mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2017/white.svg",
    //   links: [
    //     {
    //       title: "Source (Mobile)",
    //       icon: <Icons.github className="h-4 w-4" />,
    //       href: "https://github.com/mattBlackDesign/recipic-ionic",
    //     },
    //     {
    //       title: "Source (Server)",
    //       icon: <Icons.github className="h-4 w-4" />,
    //       href: "https://github.com/mattBlackDesign/recipic-rails",
    //     },
    //   ],
    // },
    // {
    //   title: "QHacks II",
    //   dates: "February 3rd - 5th, 2017",
    //   location: "Kingston, Ontario",
    //   description:
    //     "Developed a mobile game which enables city-wide manhunt with random lobbies",
    //   image:
    //     "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/qhacks.png",
    //   mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2017/white.svg",
    //   links: [
    //     {
    //       title: "Source (Mobile)",
    //       icon: <Icons.github className="h-4 w-4" />,
    //       href: "https://github.com/dillionverma/human-huntr-react-native",
    //     },
    //     {
    //       title: "Source (API)",
    //       icon: <Icons.github className="h-4 w-4" />,
    //       href: "https://github.com/mattBlackDesign/human-huntr-rails",
    //     },
    //   ],
    // },
    // {
    //   title: "Terrible Hacks V",
    //   dates: "November 26th, 2016",
    //   location: "Waterloo, Ontario",
    //   description:
    //     "Developed a mock of Windows 11 with interesting notifications and functionality",
    //   image:
    //     "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/terrible-hacks-v.png",
    //   links: [
    //     {
    //       title: "Source",
    //       icon: <Icons.github className="h-4 w-4" />,
    //       href: "https://github.com/justinmichaud/TerribleHacks2016-Windows11",
    //     },
    //   ],
    // },
    // {
    //   title: "Portal Hackathon",
    //   dates: "October 29, 2016",
    //   location: "Kingston, Ontario",
    //   description:
    //     "Developed an internal widget for uploading assignments using Waterloo's portal app",
    //   image:
    //     "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/portal-hackathon.png",
    //   links: [
    //     {
    //       title: "Source",
    //       icon: <Icons.github className="h-4 w-4" />,
    //       href: "https://github.com/UWPortalSDK/crowmark",
    //     },
    //   ],
    // },
  ],
} as const;

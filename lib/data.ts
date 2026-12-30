import featured from "./featured-projects.json"

export const projects = [
  {
    title: "Passvyn",
    description:
      "A Python-based secured password manager which is highly secured using SHA256.",
    link: "https://github.com/thefossclub/Passvyn",
  },
  {
    title: "SafePath",
    description:
      "SafePath is an intelligent navigation platform helps users choose safer routes instead of just faster ones.",
    link: "https://github.com/thefossclub/SafePath",
  },
  {
    title: "Securecon-Bruteforce",
    description:
      "About: Site used in SecureCon for BruteForce Hands-On Challenge",
    link: "https://github.com/thefossclub/Securecon-Bruteforce",
  },
];
interface FeaturedProject {
  title: string
  description: string
  image: string
  link: string
  liveLink?: string
  issue?: number
}

export const featuredProjects: FeaturedProject[] = featured

export const events = [
  {
    title: "Introduction to FOSS",
    date: "December 24, 2023",
    description:
      "Conducted an event on the basic fundamentals of FOSS and educated students about the key terms used in the world of open source.",
    image: "/FOSS_Introduction.webp?height=300&width=400",
  },
  {
    title: "Linux Installation & the Power of Command Line",
    date: "February 15, 2024",
    description:
      "Hands-on workshop on Linux installation, configuration, and basic CLI commands.",
    image: "/Linux_installation.webp?height=300&width=400",
  },
  {
    title: "How_To?",
    date: "April 15, 2024",
    description:
      "Conference with talks, workshops, and networking with industry experts.",
    image: "/How_to.webp?height=300&width=400",
  },
  {
    title: "FOSS Hack '24",
    date: "July 27, 2024",
    description:
      "Hackathon for students to develop innovative tech solutions with mentorship.",
    image: "/Hack24.webp?height=300&width=400",
  },
  {
    title: "Incepta (Introductory Event)",
    date: "October 14, 2024",
    description:
      "Introductory event for first-year students on open source, AI, and entrepreneurship.",
    image: "/incepta.webp?height=300&width=400",
  },
  {
    title: "Capture The Flag (CTF – Technovate)",
    date: "October 24, 2024",
    description:
      "Competitive cybersecurity event with challenges to test students’ skills.",
    image: "/Technovate.webp?height=300&width=400",
  },
  {
    title: "FOSS Hack '25",
    date: "February 22-23, 2025",
    description:
      "National-level hybrid hackathon for innovative open-source solutions.",
    image: "/Hack25.webp?height=300&width=400",
  },
  {
    title: "Lumexis: Interactive session on Git & Open-Source Alternatives",
    date: "September 2, 2025",
    description:
      "We shared our vision, covered FOSS principles and open-source alternatives, and ended with a live Git demo.",
    image: "/lumexis.webp?=300&width=400",
  },
  {
    title: "SecureCon",
    date: "October 8, 2025",
    description:
      "A cybersecurity event with a talk and hands-on practice in port scanning, SQL injection and brute force.",
    image: "/SecureCon.webp?height=300&width=400",
  },
  {
    title: "Unlocking TUX: Linux Installation Party",
    date: "October 15, 2025",
    description:
      "A hands-on session to install Linux, learn how it works, and see why developers love it.",
    image: "/Unlocking-TUX-Linux-Installation-Party.webp?=300&width=400",
  },
  {
    title: "FOSS Hack 2026",
    date: "March 1-31, 2026",
    description:
      "India's biggest FOSS hackathon, a month long. Build something new or contribute to existing projects.",
    image: "/fosshack/FOSSHack2026.webp?height=300&width=400",
    link: "/fosshack",
  },
  {
    title: "The COMMIT Theory",
    date: "September 19, 2026",
    description:
      "An interactive session on Git, GitHub, OSM, Linux and AI, and how to start contributing to open source.",
    image: "/the-commit-theory.webp",
  },
  {
    title: "KDE 30th Anniversary Celebration",
    date: "October 13, 2026",
    description:
      "Celebrating 30 years of KDE: its history, Linux desktops, and how to make your first KDE contribution.",
    image: "/kde-30th-anniversary-2.webp",
  },
];

export const Mentors = [
  {
    name: "Vaibhav Pratap Singh",
    role: "CEH",
    link: "https://v8v88v8v88.com",
  },
  {
    name: "Diti Vasisht",
    role: "AI/ML specialist",
    link: "https://diti.is-a.dev",
  },
  {
    name: "Satyam Mishra",
    role: "Java Developer",
    link: "https://github.com/satyyam11",
  },
  {
    name: "Ashwany Kumar Sharma",
    role: "WEB Dev",
    link: "https://github.com/ashwanyksharma",
  },
  {
    name: "Avneesh Kumar",
    role: "Developer/Digital Artist",
    link: "https://abneeeees.is-a.dev",
  },
  {
    name: "Tanmay Maheshwari",
    role: "System Programmer",
    link: "https://github.com/lilsuperuser",
  },
  {
    name: "Jayesh Bisht",
    role: "Game Developer",
    link: "https://deevi-conf.github.io/personal-clay-website/",
  },
  {
    name: "Aditya Sachdeva",
    role: "Graphic Designer",
    link: "https://github.com/Adi-333",
  },
  {
    name: "Nitya Kapoor",
    role: "Digital Artist",
    link: "https://lishhgoyo.github.io/",
  },
];

export const coreTeam = [
  { name: "Ms. Shilpa Khurana", role: "Convenor" },
  {
    name: "Krish Gupta",
    role: "Lead",
    link: "https://akris.is-a.dev",
  },
  {
    name: "Bhumi Aggarwal",
    role: "Co-Lead",
    link: "https://github.com/CurlyBracket11/",
  },
  {
    name: "Aditya Singh",
    role: "Secretary",
    link: "https://github.com/bhismpitamah/",
  },
  {
    name: "Tooshar Bhardwaj",
    role: "Community Manager",
    link: "https://walkingdead1407.xyz/",
  },
  {
    name: "Suryansh Sharma",
    role: "Community Manager",
    link: "https://github.com/Surydevx/",
  },
  {
    name: "Ritesh Kumar Rana",
    role: "Community Manager",
    link: "https://r17e8h.is-a.dev/",
  },
  {
    name: "Sejal Madaan",
    role: "Graphic Designer",
    link: "https://github.com/sejaaaaaaL/",
  },
  {
    name: "Vanshika",
    role: "Graphic Designer",
    link: "https://github.com/vanshikaj18/",
  },
  {
    name: "Priyal Chadha",
    role: "Event Manager",
    link: "https://github.com/cosmica024/",
  },
  {
    name: "Dhruv Kataria",
    role: "Event Manager",
    link: "https://github.com/CuriousGoodBoy/",
  },
  {
    name: "Aanya Sinha",
    role: "PR & Outreach",
    link: "https://github.com/aanyaasinhha/",
  },
  {
    name: "Reeya Pandey",
    role: "PR & Outreach",
    link: "https://github.com/ree4yaa/",
  },
  {
    name: "Paarthsaarthi Sunaria",
    role: "Videographer (DOP)",
    link: "https://github.com/P4rryy/",
  },
  {
    name: "Tripta Taneja",
    role: "Social Media Head",
    link: "https://github.com/triptahhh/",
  },
];


export const timelineEvents = [
  { year: "2022", title: "Idea Initiated" },
  { year: "2023", title: "Club Created in DTC" },
  { year: "2024", title: "Conducted 7+ Major Events" },
  { year: "2025", title: "Organized 2 (36 Hours) FOSS Hacks" },
  { year: "2025", title: "Joined FOSS United" },
  { year: "2025", title: "Conducted 6+ Major Events and OCC" },
  { year: "2026", title: "Organized FOSS Hack 2026 Month‑Long" },
];

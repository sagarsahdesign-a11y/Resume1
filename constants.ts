import { ResumeData } from './types';

export const RESUME_DATA: ResumeData = {
  name: "SAGAR SAH",
  title: "UI/UX Designer",
  openTo: ["UI Designer", "Product Designer", "UX Designer", "Frontend Developer"],
  contact: {
    location: "Bengaluru, India",
    phone: "+91 74162 92404",
    email: "sagar.sah.design@gmail.com",
    linkedin: "linkedin.com/in/sagar-shah-389980319/",
    portfolio: "fearless-yards-788912.framer.app"
  },
  summary: "Multidisciplinary UI/UX designer currently pursuing B.Tech (Cyber Security). I design usable, accessible interfaces and ship polished prototypes for web & mobile. I bridge design and front-end dev (HTML/CSS/JS) to deliver designs that are buildable and secure.",
  skills: [
    {
      category: "Design",
      items: ["UX Research", "Interaction Design", "Visual Design", "Design Systems", "Wireframing", "Accessibility"]
    },
    {
      category: "Development",
      items: ["HTML", "CSS", "JavaScript (Basics)", "Framer Prototyping"]
    },
    {
      category: "Tools",
      items: ["Figma", "Framer", "Photoshop", "Illustrator", "Notion"]
    },
    {
      category: "Soft Skills",
      items: ["Cross-functional Collaboration", "Stakeholder Communication", "Usability Testing"]
    }
  ],
  experience: [
    {
      role: "Freelance UI/UX Designer",
      company: "Remote",
      period: "Jan 2024 – Present",
      type: "Remote",
      points: [
        "Led end-to-end UI for web & mobile projects across healthcare, e-commerce, and hospitality; delivered interactive prototypes that cut handoff time with devs.",
        "Built reusable component libraries to ensure visual consistency and speed up delivery across projects.",
        "Improved user onboarding flows for a café app, increasing task completion in prototype tests."
      ]
    },
    {
      role: "Freelance Designer (UI/UX)",
      company: "Various Clients",
      period: "Mar 2023 – Nov 2024",
      type: "Freelance",
      points: [
        "Delivered modern UI for café management and B2B platforms under tight deadlines; iterated based on user feedback and stakeholder reviews.",
        "Handed off build-ready specs (Figma + CSS guidance) that reduced dev iteration rounds."
      ]
    }
  ],
  education: [
    {
      degree: "Bachelor of Technology, Cyber Security",
      institution: "GIET College",
      period: "Aug 2023 – Mar 2027"
    },
    {
      degree: "High School (Science)",
      institution: "DAV College, Kathmandu",
      period: "2020 – 2022"
    }
  ],
  projects: [
    {
      name: "ZenTrade",
      category: "B2B Trading Platform",
      description: "Redesigned navigation and dashboards for complex workflows; prototype improved clarity of key trading flows."
    },
    {
      name: "MountainBrew / Café App",
      category: "Mobile App",
      description: "Mobile ordering + loyalty flows; designed end-to-end experience and high-fidelity prototypes."
    },
    {
      name: "ATG Hotels",
      category: "Hotel Website",
      description: "Responsive booking-first UI and streamlined search/filters for improved UX."
    },
    {
      name: "FitPulse",
      category: "Fitness App",
      description: "Health-tracking dashboard with accessibility-first patterns."
    }
  ],
  certifications: [
    {
      name: "UI/UX Design",
      details: "Tutedude (2024); Adobe XD UI Design; Figma | Framer | HTML | CSS | Photoshop | Illustrator | Notion"
    }
  ],
  extras: "Content creator on LinkedIn & Instagram (8k followers on LinkedIn) — post daily UI/UX content, case studies, and tips."
};
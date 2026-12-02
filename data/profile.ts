// Curated from data/profile-data.json (LinkedIn export). Edit copy here.

export const profile = {
  name: "Aebbie Rontos",
  role: "Senior Software Engineer",
  tagline: "Custom MES & Software",
  location: "South Bend, IN",
  links: {
    linkedin: "https://www.linkedin.com/in/aebbie-rontos-9a656972/",
    github: "https://github.com/aevi1103",
    // TODO: replace with your real email
    email: "you@example.com",
  },
};

export const summary = {
  headline: "Shop floor to software.",
  intro: [
    "I'm Aebbie Rontos, a senior software engineer building end-to-end manufacturing systems: real-time dashboards, production and quality systems, ERP integrations, and paperless digital workflows.",
    "12 years in manufacturing, from the plant floor to senior engineering. Now I'm bringing AI into plant operations.",
  ],
};

export type HobbyIcon = "hammer" | "box" | "camera";

export const hobbies: { icon: HobbyIcon; title: string; body: string }[] = [
  {
    icon: "hammer",
    title: "Woodworking",
    body: "Turning rough lumber into things that last. Same measure-twice mindset I bring to software.",
  },
  {
    icon: "box",
    title: "3D printing",
    body: "Designing and printing parts, jigs, and fixtures. Rapid prototyping, just in plastic.",
  },
  {
    icon: "camera",
    title: "Photography",
    body: "Capturing everyday scenes and the light in them, including the photo behind this page.",
  },
];

export type SolutionIcon = "app" | "dashboard" | "workflow" | "modernize" | "integrate" | "ai";

export const solutions = {
  intro:
    "Manufacturing is my specialty, but I also build custom software for businesses of any kind. If your team is working around spreadsheets, disconnected systems, or tools that don't fit how you work, I can build something that does.",
  items: [
    {
      icon: "app",
      title: "Internal web apps",
      body: "Job order systems, project trackers, and knowledge portals your team will actually use.",
    },
    {
      icon: "dashboard",
      title: "Dashboards & reporting",
      body: "KPIs from scattered data sources, pulled into one live view.",
    },
    {
      icon: "workflow",
      title: "Workflow automation",
      body: "Spreadsheets, email chains, and paper forms replaced with streamlined apps.",
    },
    {
      icon: "modernize",
      title: "Legacy modernization",
      body: "Aging desktop and classic ASP apps rebuilt as fast, maintainable web apps.",
    },
    {
      icon: "integrate",
      title: "Integrations & APIs",
      body: "ERP, HR, and third-party systems connected so data flows without re-keying.",
    },
    {
      icon: "ai",
      title: "AI assistants",
      body: "Chat assistants and agents grounded in your own business data.",
    },
  ] satisfies { icon: SolutionIcon; title: string; body: string }[],
};

export type ServiceIcon = "factory" | "activity" | "plug" | "sparkles";

export const services: { icon: ServiceIcon; title: string; body: string }[] = [
  {
    icon: "factory",
    title: "Custom MES",
    body: "OEE tracking, production scheduling, traceability, and quality alert systems, built around how your plant actually runs.",
  },
  {
    icon: "activity",
    title: "Real-time machine data",
    body: "PLC and OPC UA signals turned into live dashboards, operator screens, and alerts.",
  },
  {
    icon: "plug",
    title: "ERP & system integration",
    body: "Connecting Epicor, SAP, ADP, and Tulip, and replacing the spreadsheets and paper in between.",
  },
  {
    icon: "sparkles",
    title: "AI for operations",
    body: "Agents, MCP servers, and assistants on Azure AI Foundry, OpenAI, and the AI SDK that surface insight from manufacturing data.",
  },
];

export const experience: {
  period: string;
  role: string;
  company: string;
  highlights: string[];
}[] = [
  {
    period: "2022 — Present",
    role: "Sr. Software Engineer",
    company: "PJ Wallbank Springs, Inc.",
    highlights: [
      "Built a production KPI platform that unifies Epicor, ADP, and PLC machine data.",
      "Real-time machine monitoring, operator interfaces, and Tulip + Epicor dynamic work instructions.",
      "Integrating AI agents and assistants into internal tooling.",
    ],
  },
  {
    period: "2021 — 2022",
    role: "Software Developer · Global Projects",
    company: "Tenneco",
    highlights: [
      "Lead developer on a multi-plant job order system that replaced a shared Excel file.",
      "Led a piston traceability application built on PLC signals and OPC data.",
    ],
  },
  {
    period: "2019 — 2021",
    role: "Application Developer",
    company: "Federal-Mogul Powertrain",
    highlights: [
      "Web-based downtime tracking: **+50%** data transparency.",
      "Digital paging system: **−25%** team reaction time.",
    ],
  },
  {
    period: "2016 — 2019",
    role: "Computer Integrated Manufacturing Support",
    company: "Federal-Mogul Powertrain",
    highlights: [
      "Paperless Hour-by-Hour system saving **$2,500/month** in printing.",
      "Quality Alert System: **+80%** communication between engineers and inspectors.",
    ],
  },
  {
    period: "2014 — 2016",
    role: "Document Control Administrator",
    company: "Federal-Mogul Powertrain",
    highlights: ["Where it started: Excel and Access tools for production data, SAP MM."],
  },
];

export const stack: { group: string; items: string[] }[] = [
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "Redux", "Tailwind CSS", "SAPUI5 / Fiori"] },
  { group: "Backend", items: ["C#", ".NET Core", "ASP.NET MVC", "GraphQL / Apollo", "Node.js", "REST APIs", "System Architecture"] },
  { group: "Data", items: ["SQL Server", "PostgreSQL", "T-SQL", "Database Design"] },
  { group: "Industrial", items: ["PLC", "OPC UA", "Epicor ERP", "SAP", "Tulip"] },
  { group: "AI", items: ["Claude Code", "Codex", "GitHub Copilot", "Azure AI Foundry", "OpenAI API", "AI SDK", "LangChain", "MCP", "Ollama"] },
  { group: "Cloud & DevOps", items: ["Azure", "Azure Functions", "Azure DevOps", "Docker", "Git", "Linux"] },
];

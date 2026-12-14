// Central content store — sourced from Irfan's resume (Aug 2026) + GitHub profile.
// Edit this file directly to update site copy.

export const profile = {
  name: "Irfan Shaik",
  role: "Software Engineer",
  location: "Chicago, IL",
  email: "irfhan.shaikk@gmail.com",
  phone: "312-451-0479",
  github: "https://github.com/Ishai21",
  githubHandle: "Ishai21",
  linkedin: "https://linkedin.com/in/-irfanshaik",
  summary:
    "Full-stack software engineer and CS Master's candidate (4.0 GPA) with hands-on experience across AI/ML and infrastructure — from distributed data pipelines (Apache Flink, Amazon EKS) to LLM-integrated microservice architectures (Kafka, Spring Boot, GROQ/Gemini APIs). Comfortable navigating ambiguous systems and picking up new tools quickly, with production backend experience in Java/Spring Boot and a track record of shipping end-to-end, from API design to cloud deployment.",
  tagline: "I build backend systems and distributed data pipelines — end to end, from schema to deploy.",
};

// Opening line — sets the tone before anything resume-shaped shows up.
export const quote =
  "I've always cared more about the systems nobody notices than the features everyone screenshots — the ones just quietly working at 3 a.m., doing exactly what they're supposed to.";

// Rotating roles in the hero headline — the different hats, not just the job title.
export const heroRoles = [
  "a Software Engineer.",
  "an AI Engineer.",
  "a Full-Stack Developer.",
  "a Forward-Deployed Engineer.",
  "a Basketball Captain.",
];

// Short, human-voiced intro. `profile.summary` above still exists as the
// "longer version" revealed on click, so nothing from the resume is lost.
export const bioShort =
  "I'm a backend-leaning engineer finishing a Master's at UIC — most of my time goes into distributed systems, and lately, wiring LLMs into places they didn't used to be. I like picking up a stack I've never touched and shipping with it anyway.";

// EDIT ME: placeholder contact details for the "Let's Connect" section.
// Swap these for your real phone number / preferred contact email / LinkedIn
// handle before sharing this site widely — left as dummy values on purpose.
export const contact = {
  email: "ishai21@uic.edu",
  linkedinDisplay: "https://linkedin.com/in/-irfanshaik",
  availability:
    "Open to full-time software engineering roles starting May 2027 — always happy to talk distributed systems, LLM tooling, or pickup basketball in the meantime.",
};

export type Experience = {
  org: string;
  org_detail?: string;
  role: string;
  location: string;
  start: string;
  end: string;
  bullets: string[];
  stack?: string[];
};

export const experience: Experience[] = [
  {
    org: "University of Illinois Chicago",
    org_detail: "College of Engineering",
    role: "Full-Stack Developer, Graduate Hourly Assistant",
    location: "Chicago, IL",
    start: "Apr 2026",
    end: "Present",
    bullets: [
      "Building the backend for a grant-application tracking system used across the College of Engineering, modeling the workflow as applications move from faculty submission through department head and grants coordinator review.",
      "Designed the relational database schema and table relationships from scratch, along with REST API routes and business logic for timeline and status tracking, surfaced through a React frontend.",
    ],
    stack: ["Node.js", "Sequelize ORM", "MySQL", "React"],
  },
  {
    org: "Accenture",
    role: "Associate Software Engineer",
    location: "Hyderabad, Telangana",
    start: "Jun 2024",
    end: "Jul 2025",
    bullets: [
      "Built backend REST API endpoints for an order allocation service, routing incoming orders to available plants based on capacity.",
      "Used Claude throughout development to accelerate delivery — generating code, writing test cases and user stories, and supporting code review.",
    ],
    stack: ["Java", "Spring Boot", "MySQL"],
  },
];

export type Internship = {
  org: string;
  role: string;
  location?: string;
  start: string; // free text, e.g. "May 2023" or "45-day program"
  end?: string;
  bullets: string[];
  certificate?: { src: string; width: number; height: number }; // image in /public
  isPlaceholder?: boolean; // renders muted/italic until real details are added
};

// Newest first. Details come from the internship certificates (org, role, length,
// dates) and nothing more -- add what you actually built to each `bullets` list.
export const internships: Internship[] = [
  {
    org: "Investegrow Pvt Ltd",
    role: "Front End Developer Intern",
    start: "May 2023",
    end: "Jun 2023",
    bullets: ["Completed a 40-day Front End Developer internship program (20 May to 30 June 2023)."],
    certificate: { src: "/images/certificates/frontend-investegrow.jpg", width: 1400, height: 1017 },
  },
  {
    org: "Oasis Infobyte",
    role: "Web Development & Designing Intern",
    start: "Completed Feb 2023",
    bullets: ["Completed a 1-month internship in Web Development and Designing."],
    certificate: { src: "/images/certificates/webdev-oasis-infobyte.jpg", width: 1400, height: 1017 },
  },
  {
    org: "AbhiTrainings",
    role: "AWS & DevOps Intern",
    start: "45-day program",
    bullets: ["Completed a 45-day AWS & DevOps internship, mentored by Abhilash Sandupatla."],
    certificate: { src: "/images/certificates/aws-devops-abhitrainings.jpg", width: 1400, height: 1017 },
  },
  // EDIT ME: couldn't pull LinkedIn details automatically (the profile blocks
  // automated fetches). Replace role/dates/bullets with the real IIIT Hyderabad
  // internship details, then delete `isPlaceholder`.
  {
    org: "IIIT Hyderabad",
    role: "Research Intern",
    location: "Hyderabad, Telangana",
    start: "Undergrad",
    bullets: ["Full write-up in progress — reach out for details in the meantime."],
    isPlaceholder: true,
  },
];

export type Project = {
  slug: string;
  name: string;
  period: string;
  summary: string; // one line, shown on the card
  description: string; // longer, shown in the detail view
  bullets: string[];
  stack: string[];
  githubRepo?: string; // maps to a repo name on github.com/Ishai21
  repoUrl?: string; // full URL, for repos outside the Ishai21 account (overrides githubRepo)
  demoUrl?: string;
  metrics?: { value: string; label: string }[]; // detail view only, never on the card
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "pathology-vector-db-rag",
    name: "Pathology Image Vector DB + RAG",
    period: "Fall 2026",
    summary:
      "A local vector database and RAG system that describes unseen pathology images from similar, already-described ones.",
    description:
      "A fully local vector database and RAG system that tests whether similarity search over existing image descriptions can produce a useful description of an unseen pathology image. Built solo for CS 594 (Vector Databases) at UIC.",
    bullets: [
      "Built a Postgres + pgvector store over 4,288 PathVQA images, embedded with PLIP (a pathology-tuned CLIP), composing HNSW approximate search with SQL leakage filters in a single query. Generation runs on a local Llama 3.2 3B via Ollama, with no external API calls.",
      "Evaluated against an explicit no-retrieval control on held-out test images: open-ended exact match rose from 0.014 to 0.233 and yes/no accuracy from 0.342 to 0.733. Separated the effect of the model answering instead of hedging from the effect of answering correctly, rather than reporting only the headline number.",
      "Showed PLIP beats a same-architecture CLIP baseline at every k (+4.8 to +6.6 points), and that image-only queries outperform fused image + question queries. HNSW cut server-side search time 24.8x with recall@10 of 1.0, though end-to-end latency was unchanged because driver overhead dominated.",
      "Detected and excluded 9 cross-split duplicate images (SHA-256 plus perceptual hashing) that would have inflated every metric, and documented the system's limitations in the repo.",
    ],
    stack: ["Python", "PostgreSQL", "pgvector", "HNSW", "PLIP", "CLIP", "Ollama", "Llama 3.2", "Streamlit"],
    repoUrl: "https://github.com/UIC-CS594-Fall2026/Pathology_RAG_System",
    demoUrl: "https://youtu.be/xqYdd4WsdDE",
    metrics: [
      { value: "16×", label: "open-ended exact match vs. no-retrieval control" },
      { value: "0.733", label: "yes/no accuracy (control: 0.342)" },
      { value: "24.8×", label: "faster HNSW search, recall@10 = 1.0" },
    ],
    featured: true,
  },
  {
    slug: "research-knowledge-graph",
    name: "Research Knowledge Graph",
    period: "Aug – Dec 2025",
    summary:
      "Turns unstructured research papers into a queryable Neo4j knowledge graph, fed by a distributed ingestion pipeline.",
    description:
      "A GraphRAG system that transforms unstructured research papers into a queryable Neo4j semantic graph, with a distributed ingestion pipeline built for scale.",
    bullets: [
      "Designed a GraphRAG system that transformed unstructured research papers into a Neo4j semantic graph, improving document retrieval precision by 40%.",
      "Built a distributed, multi-threaded ingestion pipeline on Amazon EKS using Apache Flink, reducing large-scale document processing time by 60% through concurrent parallel sharding and atomic indexing.",
    ],
    stack: ["Java", "Apache Flink", "Amazon EKS", "MapReduce", "Neo4j", "Ollama"],
    githubRepo: "GraphRAG",
    featured: true,
  },
  {
    slug: "expense-ease",
    name: "ExpenseEase",
    period: "Mar – Jun 2026",
    summary:
      "An event-driven expense tracker with an LLM that turns raw bank SMS messages into structured transactions.",
    description:
      "A distributed expense-tracking platform with event-driven microservices and an LLM that turns raw bank SMS into structured transactions in real time.",
    bullets: [
      "Architected a distributed expense-tracking platform across 4 Spring Boot microservices (Auth, User, Expense, DataScience), using Kong API Gateway with custom Lua plugins for authentication and Apache Kafka for event-driven inter-service communication.",
      "Integrated GROQ's LLM API to automatically parse bank SMS messages into structured transactions with 99% detection accuracy, powering real-time budget alerts and spending analytics in a React Native mobile app.",
      "Deployed the system as 7 containerized services via Docker Compose with a MySQL backend, achieving sub-second API response times.",
    ],
    stack: ["Spring Boot", "Kafka", "Kong Gateway", "React Native", "Docker", "MySQL", "GROQ AI API"],
    githubRepo: "ExpenseTrackerApp",
    featured: true,
  },
];

export const blogHome = "https://irfanshaik977311.substack.com";

export type BlogPost = {
  title: string;
  url: string;
  platform: string;
  date?: string; // optional, e.g. "Dec 2026"
  summary?: string; // optional one-liner shown under the title
};

// EDIT ME: newest first. The title below was inferred from the post's URL slug
// ("the-app-said-25-minutes-my-food-took"), so paste in the exact published title,
// plus a date and a one-line summary if you want them shown on the card.
export const blogPosts: BlogPost[] = [
  {
    title: "The app said 25 minutes. My food took…",
    url: "https://irfanshaik977311.substack.com/p/the-app-said-25-minutes-my-food-took",
    platform: "Substack",
  },
];

export type Education = {
  school: string;
  location: string;
  degree: string;
  detail: string;
  start: string;
  end: string;
  coursework?: string[];
};

export const education: Education[] = [
  {
    school: "University of Illinois — Chicago",
    location: "Chicago, IL",
    degree: "Master's in Computer Science",
    detail: "4.0 GPA",
    start: "Aug 2025",
    end: "May 2027",
    coursework: [
      "Data Structures & Algorithms",
      "Distributed Systems",
      "Cloud Computing",
      "Introduction to Machine Learning",
    ],
  },
  {
    school: "Rajiv Gandhi University of Knowledge Technologies, Basar",
    location: "Hyderabad, Telangana",
    degree: "Bachelor of Technology in Computer Science",
    detail: "3.7 GPA",
    start: "May 2020",
    end: "May 2024",
  },
];

export type Certification = {
  name: string;
  issuer: string;
  date: string;
};

export const certifications: Certification[] = [
  { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", date: "Feb 2026" },
  { name: "Google AI Professional Certificate", issuer: "Google", date: "Mar 2026" },
];

export const skills: { category: string; items: string[] }[] = [
  { category: "Languages", items: ["Java", "JavaScript", "Python", "C++", "SQL"] },
  { category: "Backend & Frameworks", items: ["Node.js", "Express.js", "Spring Boot", "Sequelize ORM"] },
  {
    category: "Distributed Systems & Messaging",
    items: ["Apache Kafka", "Apache Flink", "Kong API Gateway", "Multi-threaded / Concurrent Processing"],
  },
  { category: "Databases", items: ["MySQL", "Neo4j", "MongoDB"] },
  { category: "Cloud & DevOps", items: ["AWS (EKS)", "Docker", "Linux"] },
  { category: "Tools", items: ["Postman", "Git", "IntelliJ", "VS Code", "Cursor", "Claude"] },
];

export type Habit = {
  title: string;
  detail: string;
  icon: "basketball" | "volunteer" | "code" | "learning";
};

// User-provided: basketball + volunteering. Org name left generic — edit `detail`
// below once you want to name the specific organization.
export const habits: Habit[] = [
  {
    title: "Basketball",
    detail:
      "Play regularly — pickup games and rec leagues. It's the one hour a day that has nothing to do with a screen, and it's taught me more about staying level under pressure than most sprints have.",
    icon: "basketball",
  },
  {
    title: "Volunteering",
    detail:
      "Volunteer with a community organization on an ongoing basis — small, consistent time rather than one-off events. Add specifics here once you'd like the org named.",
    icon: "volunteer",
  },
  {
    title: "Daily DSA practice",
    detail:
      "Keep a running problem-a-day habit — logged publicly in DSA_DAILY on GitHub. It's less about interview prep at this point and more about keeping the fundamentals sharp.",
    icon: "code",
  },
  {
    title: "Reading up on AI/ML",
    detail:
      "Working through the Google AI Professional Certificate and following LLM tooling closely (Claude, GROQ, Ollama) — most of it ends up folded back into whatever project is active.",
    icon: "learning",
  },
];

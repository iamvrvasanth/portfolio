/**
 * Single source of truth for portfolio content.
 * Metrics and skills follow Section 4 + honesty rules (Section 6).
 * Items needing owner confirmation are marked TODO(VERIFY).
 */

export type SkillTier = 1 | 2 | 3;

export type ProjectStatus = "live" | "prototype" | "archived";

export type MetricKind = "measured" | "projected" | "self-reported";

export type NavSection = {
  id: string;
  label: string;
  href: string;
};

export type SocialLink = {
  id: "github" | "linkedin" | "email";
  label: string;
  href: string;
};

export type Metric = {
  id: string;
  label: string;
  /** Numeric value used by animated counters (displayValue may differ). */
  value: number;
  displayValue: string;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  kind: MetricKind;
  sourceProjectSlug?: string;
};

export type EducationItem = {
  id: string;
  school: string;
  degree: string;
  cgpa: string;
  endLabel: string;
  highlight?: string;
};

export type ExperienceItem = {
  id: string;
  role: string;
  company: string;
  location: string;
  start: string;
  end: string;
  bullets: string[];
  bridgeNote: string;
};

export type HowIWorkItem = {
  id: string;
  title: string;
  description: string;
};

export type Skill = {
  id: string;
  name: string;
  tier: SkillTier;
  /** Tier label for UI chips */
  tierLabel: "Built with" | "Working knowledge" | "Learning / familiarity";
  category: SkillCategory;
  /** Project slugs that used this skill (for skill → project filter). */
  projectSlugs: string[];
};

export type SkillCategory =
  | "Languages"
  | "Data & ML"
  | "Deep Learning & NLP"
  | "GenAI & RAG"
  | "Serving & Cloud"
  | "Analytics & Tools"
  | "Web";

export type PipelineNode = {
  id: string;
  label: string;
  tech: string;
  rationale: string;
};

export type ProjectMetric = {
  label: string;
  value: string;
  kind: MetricKind;
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  timeframe: string;
  status: ProjectStatus;
  statusLabel: string;
  role: string;
  outcome: string;
  problem: string;
  solution: string;
  stack: string[];
  metrics: ProjectMetric[];
  challenge?: string;
  challengeSolution?: string;
  pipeline: PipelineNode[];
  image?: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  featured: boolean;
  featuredOrder: number;
  /** TODO(VERIFY): set when owner provides a working URL */
  verifyNotes?: string[];
};

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  detail?: string;
  /** Official external verification URL (Coursera, Credly, Udemy, etc.) */
  verifyUrl?: string;
  /** Local certificate PDF path inside /public/certifications/ */
  certificatePdf?: string;
};

export type NoteStub = {
  slug: string;
  title: string;
  status: "outline";
  outline: string[];
};

export type Profile = {
  name: string;
  firstName: string;
  location: string;
  email: string;
  linkedin: string;
  github: string;
  githubUsername: string;
  targetRoles: string[];
  statusPill: string;
  rotatingRoles: string[];
  heroStatement: string;
  about: string;
  resumePdfPath: string;
  photoPath: string;
  lastUpdated: string;
  siteRepoUrl: string;
  navSections: NavSection[];
  socials: SocialLink[];
  metricsWall: Metric[];
  education: EducationItem[];
  experience: ExperienceItem[];
  howIWork: HowIWorkItem[];
  skills: Skill[];
  projects: Project[];
  certifications: Certification[];
  noteStubs: NoteStub[];
  chatbotSuggestedQuestions: string[];
};

const tierLabel = (tier: SkillTier): Skill["tierLabel"] => {
  if (tier === 1) return "Built with";
  if (tier === 2) return "Working knowledge";
  return "Learning / familiarity";
};

function skill(
  id: string,
  name: string,
  tier: SkillTier,
  category: SkillCategory,
  projectSlugs: string[],
): Skill {
  return { id, name, tier, tierLabel: tierLabel(tier), category, projectSlugs };
}

export const profile: Profile = {
  name: "Vasanth V R",
  firstName: "Vasanth",
  location: "Salem, Tamil Nadu, India",
  email: "vrvasanth1234@gmail.com",
  linkedin: "https://linkedin.com/in/vasanthvr",
  github: "https://github.com/iamvrvasanth",
  githubUsername: "iamvrvasanth",
  targetRoles: [
    "Data Scientist",
    "Data Analyst",
    "AI/ML Engineer",
    "GenAI Engineer",
  ],
  statusPill: "Open to Data Science / AI-ML internships",
  rotatingRoles: ["Data Scientist", "AI/ML Engineer", "GenAI Builder"],
  heroStatement:
    "I like taking a messy question, finding the useful signal in the data, and turning it into something people can actually use.",
  about:
    "I'm a Computer Science undergraduate at Kumaraguru College of Technology, graduating in 2027. I started with a diploma in Computer Science, then got interested in data and AI after working directly with customers. Since then, I’ve been building projects in machine learning, NLP, and RAG. I care about making models useful, checking whether they really work, and being clear about their limits.",
  resumePdfPath: "/Vasanth_VR_Resume.pdf",
  photoPath: "/portrait-cropped.webp",
  lastUpdated: "2026-12-22",
  siteRepoUrl: "https://github.com/iamvrvasanth/portfolio",
  navSections: [
    { id: "hero", label: "Home", href: "/#hero" },
    { id: "about", label: "About", href: "/#about" },
    { id: "skills", label: "Skills", href: "/#skills" },
    { id: "projects", label: "Projects", href: "/#projects" },
    { id: "experience", label: "Experience", href: "/#experience" },
    { id: "contact", label: "Contact", href: "/#contact" },
  ],
  socials: [
    {
      id: "github",
      label: "GitHub",
      href: "https://github.com/iamvrvasanth",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://linkedin.com/in/vasanthvr",
    },
    {
      id: "email",
      label: "Email",
      href: "/#contact",
    },
  ],
  metricsWall: [
    {
      id: "student-agent-tests",
      label: "Automated tests (Student Agent)",
      value: 77,
      displayValue: "77",
      suffix: "+",
      kind: "measured",
      sourceProjectSlug: "student-agent",
    },
    {
      id: "pii-removed",
      label: "Identifiers stripped before AI",
      value: 38735,
      displayValue: "38,735",
      kind: "measured",
      sourceProjectSlug: "student-agent",
    },
    {
      id: "f1-emotion",
      label: "Emotion macro F1 (Sentiment AI)",
      value: 0.82,
      displayValue: "0.82",
      decimals: 2,
      kind: "measured",
      sourceProjectSlug: "full-sentiment-ai",
    },
    {
      id: "hrone-tests",
      label: "API tests passing (HRONE)",
      value: 92,
      displayValue: "92",
      kind: "measured",
      sourceProjectSlug: "hrone-attendance-api",
    },
    {
      id: "rag-chunks",
      label: "Knowledge base chunks (RAG)",
      value: 2800,
      displayValue: "2,800+",
      suffix: "+",
      kind: "measured",
      sourceProjectSlug: "rag-interviewer",
    },
    {
      id: "roc-auc",
      label: "Test ROC-AUC (Churn model)",
      value: 0.74,
      displayValue: "0.74",
      decimals: 2,
      kind: "measured",
      sourceProjectSlug: "customer-churn-prediction",
    },
  ],
  education: [
    {
      id: "kct",
      school: "Kumaraguru College of Technology",
      degree: "B.E. Computer Science and Engineering",
      cgpa: "7.5/10",
      endLabel: "Expected May 2027",
    },
    {
      id: "tpc",
      school: "Thiagarajar Polytechnic College",
      degree: "Diploma in Computer Science and Engineering",
      cgpa: "9.7/10",
      endLabel: "May 2024",
      highlight: "First-Class Distinction",
    },
  ],
  experience: [
    {
      id: "bikefixup",
      role: "Customer Support Executive",
      company: "Bikefixup",
      location: "Remote",
      start: "Jun 2024",
      end: "Nov 2024",
      bullets: [
        "Handled 50+ daily customer queries with 95% satisfaction.",
        "Cut response time by 20% through clearer triage and CRM workflows.",
        "Used CRM data and support metrics to spot recurring failure modes.",
      ],
      bridgeNote:
        "This role is where customer-analytics interest started — it leads directly into the churn and RFM projects.",
    },
  ],
  howIWork: [
    {
      id: "measure",
      title: "Measure everything",
      description:
        "Benchmarks, holdouts, and honest metrics before claims — F1, ROC-AUC, latency, and labeled projections.",
    },
    {
      id: "ship",
      title: "Ship end-to-end",
      description:
        "From messy data and modeling to APIs, dashboards, and deployable demos — not notebooks that stop at accuracy.",
    },
    {
      id: "explain",
      title: "Explain the model",
      description:
        "Interpretability first: SHAP drivers, grounded RAG answers, and clear limits on what the system does not know.",
    },
  ],
  skills: [
    // Tier 1 — Built with
    skill("python", "Python", 1, "Languages", [
      "rag-interviewer",
      "full-sentiment-ai",
      "customer-churn-prediction",
      "rfm-segmentation",
    ]),
    skill("sql", "SQL", 1, "Languages", [
      "customer-churn-prediction",
      "rfm-segmentation",
    ]),
    skill("pandas", "Pandas", 1, "Data & ML", [
      "customer-churn-prediction",
      "rfm-segmentation",
    ]),
    skill("numpy", "NumPy", 1, "Data & ML", ["customer-churn-prediction"]),
    skill("sklearn", "Scikit-learn", 1, "Data & ML", [
      "customer-churn-prediction",
      "rfm-segmentation",
    ]),
    skill("xgboost", "XGBoost", 1, "Data & ML", ["customer-churn-prediction"]),
    skill("shap", "SHAP", 1, "Data & ML", []),
    skill("smote", "SMOTE", 1, "Data & ML", ["customer-churn-prediction"]),
    skill("gridsearch", "GridSearchCV", 1, "Data & ML", []),
    skill(
      "clustering",
      "K-Means / GMM / Agglomerative / DBSCAN",
      1,
      "Data & ML",
      ["rfm-segmentation"],
    ),
    skill("pytorch", "PyTorch", 1, "Deep Learning & NLP", [
      "full-sentiment-ai",
    ]),
    skill("bert", "BERT / Transformers", 1, "Deep Learning & NLP", [
      "full-sentiment-ai",
      "rag-interviewer",
    ]),
    skill("hf", "Hugging Face", 1, "Deep Learning & NLP", [
      "full-sentiment-ai",
    ]),
    skill("nltk", "NLTK", 1, "Deep Learning & NLP", ["full-sentiment-ai"]),
    skill("absa", "ABSA", 1, "Deep Learning & NLP", ["full-sentiment-ai"]),
    skill("gemini", "Gemini API", 1, "GenAI & RAG", ["rag-interviewer"]),
    skill("rag", "RAG", 1, "GenAI & RAG", ["rag-interviewer"]),
    skill("chromadb", "ChromaDB", 1, "GenAI & RAG", ["rag-interviewer"]),
    skill("pydantic", "Pydantic", 1, "GenAI & RAG", ["rag-interviewer"]),
    skill("prompt-eng", "Prompt Engineering", 1, "GenAI & RAG", [
      "rag-interviewer",
    ]),
    skill("semantic-search", "Semantic Search", 1, "GenAI & RAG", [
      "rag-interviewer",
    ]),
    skill("flask", "Flask", 1, "Serving & Cloud", ["full-sentiment-ai"]),
    skill("streamlit", "Streamlit", 1, "Serving & Cloud", [
      "full-sentiment-ai",
    ]),
    skill("dash", "Dash", 1, "Serving & Cloud", ["rfm-segmentation"]),
    skill("ec2", "AWS EC2", 1, "Serving & Cloud", ["full-sentiment-ai"]),
    skill("s3", "AWS S3", 1, "Serving & Cloud", ["full-sentiment-ai"]),
    skill("git", "Git / GitHub", 1, "Analytics & Tools", [
      "rag-interviewer",
      "full-sentiment-ai",
      "customer-churn-prediction",
      "rfm-segmentation",
      "counter-visit",
      "hrone-attendance-api",
    ]),
    skill("php", "PHP", 1, "Web", []),
    skill("mysql", "MySQL", 1, "Web", []),
    skill("html-css-js", "HTML / CSS / JavaScript", 1, "Web", [
      "counter-visit",
    ]),

    // Tier 2 — Working knowledge
    skill("fastapi", "FastAPI", 2, "Serving & Cloud", [
      "rag-interviewer",
      "hrone-attendance-api",
    ]),
    skill("tensorflow", "TensorFlow", 2, "Deep Learning & NLP", []),
    skill("keras", "Keras", 2, "Deep Learning & NLP", []),
    skill("docker", "Docker", 2, "Serving & Cloud", ["full-sentiment-ai"]),
    skill("cicd", "CI/CD", 2, "Serving & Cloud", []),
    skill("powerbi", "Power BI", 2, "Analytics & Tools", []),
    skill("excel", "Advanced Excel", 2, "Analytics & Tools", []),
    skill("linux", "Linux", 2, "Analytics & Tools", []),
    skill("jupyter", "Jupyter", 2, "Analytics & Tools", [
      "customer-churn-prediction",
      "full-sentiment-ai",
      "rfm-segmentation",
    ]),
    skill("postman", "Postman", 2, "Analytics & Tools", ["full-sentiment-ai"]),

    // Tier 3 — Learning / familiarity (never present as expertise)
    skill("typescript", "TypeScript", 3, "Languages", []),
    skill("nextjs", "Next.js", 3, "Web", []),
    skill("postgres", "PostgreSQL", 3, "Languages", []),
    skill("mongodb", "MongoDB", 3, "Languages", []),
    skill("node", "Node.js / Express", 3, "Web", []),
    skill("r", "R", 3, "Languages", []),
    skill("cpp", "C / C++", 3, "Languages", []),
    skill("java", "Java", 3, "Languages", []),
    skill(
      "aws-data",
      "AWS Glue / Snowflake / Databricks",
      3,
      "Serving & Cloud",
      [],
    ),
  ],
  projects: [
    {
      id: "student-agent",
      slug: "student-agent",
      title:
        "Student Agent: Autonomous AI System Agent for Academic Assistance",
      shortTitle: "Student Agent",
      category: "Agentic AI / Desktop",
      timeframe: "Aug 2026 – Present",
      status: "prototype",
      statusLabel: "Capstone / prototype",
      role: "LLM Management",
      outcome:
        "A gated academic assistant demonstrated with 77 automated tests and 33/33 evaluation questions.",
      problem:
        "Students need an assistant that can combine Teams updates and screen context without exposing classmates' personal data.",
      solution:
        "A Windows desktop agent using a local SQLite learner model, privacy filtering, typed Gemini tool calling, Windows OCR, and an offline rules reasoner.",
      stack: [
        "Python",
        "Gemini",
        "SQLite",
        "Tool Calling",
        "Windows OCR",
        "Microsoft Graph",
        "pywebview",
      ],
      metrics: [
        { label: "Automated tests", value: "77 passing", kind: "measured" },
        {
          label: "Evaluation questions",
          value: "33/33",
          kind: "measured",
        },
        {
          label: "Identifiers removed",
          value: "38,735",
          kind: "measured",
        },
        {
          label: "AI data exposure",
          value: "0 identifiers",
          kind: "measured",
        },
      ],
      challenge:
        "Give the agent useful context while preventing personal data, unsafe actions, and hallucinated dates.",
      challengeSolution:
        "A privacy filter, a low-risk policy gate for 26 typed tools, stored-date verification, and an offline rules reasoner.",
      pipeline: [
        {
          id: "sense",
          label: "Sense",
          tech: "Teams / Graph / SharePoint / SQLite",
          rationale:
            "Feed updates and a local learner model while stripping classmates' personal data.",
        },
        {
          id: "understand",
          label: "Understand",
          tech: "Keyword search + OCR",
          rationale:
            "Support typo repair and on-demand screen help through Windows OCR.",
        },
        {
          id: "act",
          label: "Act",
          tech: "Gemini tool calling",
          rationale:
            "Plan across typed tools behind a safety gate, with up to six rounds.",
        },
        {
          id: "fallback",
          label: "Fallback",
          tech: "Offline rules reasoner",
          rationale:
            "Answer from local rules when the AI service is unavailable.",
        },
        {
          id: "verify",
          label: "Verify",
          tech: "Stored-date checks",
          rationale:
            "Compare dates in generated answers with locally stored information.",
        },
      ],
      image: "/projects/student-agent.jpg",
      featured: true,
      featuredOrder: 1,
    },
    {
      id: "rag-interviewer",
      slug: "rag-interviewer",
      title: "RAG-Powered Resume-Aware AI Interviewer",
      shortTitle: "RAG Interviewer",
      category: "Generative AI / RAG",
      timeframe: "Feb 2026 – Present",
      status: "live",
      statusLabel: "Live demo",
      role: "Sole builder",
      outcome: "Interview questions grounded in a 2,800-chunk evidence base.",
      problem:
        "Generate grounded, resume-specific technical interview questions by linking a candidate's claimed skills to semantic evidence.",
      solution:
        "Gemini-powered RAG pipeline: structured extraction from resume text → embeddings → ChromaDB → semantic retrieval → grounded question generation → scoring/evaluation.",
      stack: [
        "Python",
        "Gemini API",
        "ChromaDB",
        "Pydantic",
        "Sentence Transformers",
        "FastAPI",
        "React",
      ],
      metrics: [
        {
          label: "Skills/project evidence items",
          value: "40+",
          kind: "measured",
        },
        {
          label: "Resume text processed",
          value: "3,900+ characters",
          kind: "measured",
        },
        {
          label: "Knowledge base chunks",
          value: "2,800+",
          kind: "measured",
        },
        {
          label: "Semantic retrieval distance",
          value: "~0.64",
          kind: "measured",
        },
      ],
      challenge: "Prevent hallucinated questions",
      challengeSolution:
        "Pydantic schema validation + retrieval grounding + iterative prompt engineering.",
      pipeline: [
        {
          id: "resume",
          label: "Resume text",
          tech: "Raw text input",
          rationale: "Source of claimed skills and project evidence.",
        },
        {
          id: "extract",
          label: "Structured extraction",
          tech: "Pydantic + Gemini",
          rationale: "Normalize skills/projects into validated schemas.",
        },
        {
          id: "embed",
          label: "Embedding & vector storage",
          tech: "ChromaDB",
          rationale: "Persist chunk embeddings for semantic retrieval.",
        },
        {
          id: "retrieve",
          label: "Semantic retrieval",
          tech: "Sentence Transformers",
          rationale: "Ground questions in evidence, not model memory.",
        },
        {
          id: "generate",
          label: "Question generation",
          tech: "Prompt-engineered Gemini",
          rationale: "Produce interview questions tied to retrieved context.",
        },
        {
          id: "session",
          label: "Multi-question session",
          tech: "Session orchestration",
          rationale: "Run coherent multi-turn interview coverage.",
        },
        {
          id: "eval",
          label: "Evaluation / scoring",
          tech: "Scoring pipeline",
          rationale: "Score answers against grounded expectations.",
        },
      ],
      githubUrl:
        "https://github.com/iamvrvasanth/pgAgi_interview-ai-project",
      liveDemoUrl: "https://pgagi-interview-ai.vercel.app/",
      image: "/projects/rag-interviewer.png",
      featured: true,
      featuredOrder: 2,
    },
    {
      id: "full-sentiment-ai",
      slug: "full-sentiment-ai",
      title: "Full Sentiment AI: Multilingual Aspect-Based Sentiment Engine",
      shortTitle: "Full Sentiment AI",
      category: "NLP / Deep Learning",
      timeframe: "Jun–Aug 2026",
      status: "live",
      statusLabel: "Completed",
      role: "Sole builder",
      outcome: "One request returns language, sentiment, emotion, sarcasm and aspect-level polarity.",
      problem: "A single positive/negative label misses what a customer liked, disliked or meant sarcastically, especially in multilingual and code-mixed reviews.",
      solution: "A unified Transformer pipeline with language and code-mix detection, 5-class and 3-class sentiment, emotion, sarcasm and aspect-based sentiment analysis, served through an API and web interface with automated tests and Docker.",
      stack: ["Python", "PyTorch", "Hugging Face Transformers", "Flask", "Streamlit", "Docker", "Pytest"],
      metrics: [
        { label: "Emotion macro F1", value: "0.82", kind: "measured" },
        { label: "Sarcasm macro F1", value: "0.74", kind: "measured" },
        { label: "Aspect polarity accuracy", value: "0.82", kind: "measured" },
        { label: "5-class sentiment accuracy", value: "0.63", kind: "measured" },
      ],
      challenge: "Several separate models must behave like one reliable service",
      challengeSolution: "Model wrappers, a shared typed schema and input validation, checked by unit, API, integration and end-to-end tests.",
      pipeline: [
        { id: "input", label: "Input validation", tech: "Typed schemas", rationale: "Reject bad input before loading work onto models." },
        { id: "language", label: "Language detection", tech: "Code-mix aware", rationale: "Identify the language and mixed-language text." },
        { id: "models", label: "NLP intelligence", tech: "Transformers", rationale: "Sentiment, emotion and sarcasm predictions." },
        { id: "absa", label: "Aspect analysis", tech: "ABSA", rationale: "Find aspects and the polarity of each." },
        { id: "serve", label: "API and web UI", tech: "Flask / Streamlit", rationale: "Return one structured response with confidence." },
        { id: "quality", label: "Tests and containers", tech: "Pytest + Docker", rationale: "Reproducible runs." },
      ],
      githubUrl: "https://github.com/iamvrvasanth/full-sentiment-ai",
      image: "/projects/full-sentiment-ai.png",
      featured: true,
      featuredOrder: 3,
    },
    {
      id: "rfm-segmentation",
      slug: "rfm-segmentation",
      title: "Customer Segmentation using RFM + Clustering",
      shortTitle: "RFM Segmentation",
      category: "Data Analytics / Unsupervised ML",
      timeframe: "Jun–Oct 2025",
      status: "live",
      statusLabel: "Completed",
      role: "Sole builder",
      outcome:
        "Four behavior segments from RFM + validated clustering on 1,000 transaction records.",
      problem: "Segment retail customers by purchasing behavior.",
      solution:
        "RFM feature engineering (Python+SQL), StandardScaler, benchmark of 8 clustering configurations (K-Means, Gaussian Mixture, Agglomerative, DBSCAN) scored with Silhouette, Calinski-Harabasz, Davies-Bouldin; chose 4-cluster K-Means mapped to Potential Loyalists / At Risk / New Customers; interactive Dash dashboard with real-time filtering.",
      stack: ["Python", "SQL", "Scikit-learn", "Dash"],
      metrics: [
        { label: "Customer records", value: "1,000", kind: "measured" },
        { label: "Selected model", value: "K-Means, 4 clusters", kind: "measured" },
        { label: "Silhouette score", value: "0.416", kind: "measured" },
        { label: "Calinski-Harabasz", value: "1026.2", kind: "measured" },
      ],
      pipeline: [
        {
          id: "rfm",
          label: "RFM feature engineering",
          tech: "Python + SQL",
          rationale: "Encode recency, frequency, and monetary behavior.",
        },
        {
          id: "scale",
          label: "StandardScaler",
          tech: "Scikit-learn",
          rationale: "Normalize features for distance-based clustering.",
        },
        {
          id: "bench",
          label: "Cluster benchmarking",
          tech: "8 configs × 3 metrics",
          rationale: "Pick a stable segmentation under multiple scores.",
        },
        {
          id: "kmeans",
          label: "4-cluster K-Means",
          tech: "K-Means",
          rationale:
            "Map segments to Potential Loyalists / At Risk / New Customers.",
        },
        {
          id: "dash",
          label: "Dash dashboard",
          tech: "Dash",
          rationale: "Interactive filtering for business stakeholders.",
        },
      ],
      githubUrl:
        "https://github.com/iamvrvasanth/rfm-based-customer-segmentation",
      image: "/projects/rfm-segmentation.png",
      featured: true,
      featuredOrder: 4,
    },
    {
      id: "counter-visit",
      slug: "counter-visit",
      title: "Counter Visit: Field Sales Visit Tracker",
      shortTitle: "Counter Visit",
      category: "Full-Stack / Forward Deployed",
      timeframe: "Dec 2026",
      status: "live",
      statusLabel: "Live demo",
      role: "Solo build",
      outcome: "A phone-first, offline-capable tool that shows field reps which counter to visit next and managers how strong each visit's evidence is.",
      problem: "Field teams need to plan outlet visits and record what happened, and managers need to know which records deserve a second look.",
      solution: "Ranked counters with a reason for each, a five-item visit checklist, evidence grades from sticker code, GPS and duration, offline queueing with duplicate-safe sync, and a manager dashboard with CSV export. Priority and alerts are fixed rules, not AI.",
      stack: ["Python", "SQLite", "JavaScript", "HTML", "CSS", "Service Worker", "Vercel"],
      metrics: [
        { label: "Automated tests", value: "14 passing", kind: "measured" },
        { label: "Visit checklist", value: "5 items", kind: "measured" },
        { label: "Offline sync", value: "Duplicate-safe", kind: "measured" },
        { label: "Data sent to AI services", value: "None", kind: "measured" },
      ],
      challenge: "Visits happen where connectivity is unreliable",
      challengeSolution: "Visits queue in the browser and sync later; a stable visit ID stops duplicates. Weak evidence is flagged and never blocks saving.",
      pipeline: [
        { id: "login", label: "Role sign-in", tech: "PIN per role", rationale: "Separate rep and manager views." },
        { id: "plan", label: "Plan the day", tech: "Explicit rules", rationale: "Rank counters and show why." },
        { id: "visit", label: "Run the visit", tech: "Five-item checklist", rationale: "Capture orders, promises and collections." },
        { id: "evidence", label: "Grade evidence", tech: "Code + GPS + duration", rationale: "Flag weak records without blocking." },
        { id: "sync", label: "Offline sync", tech: "Browser queue", rationale: "Save now, send when online." },
        { id: "review", label: "Manager review", tech: "Dashboard + CSV", rationale: "Coverage, trend and needs-attention list." },
      ],
      githubUrl: "https://github.com/iamvrvasanth/countervisit-fde-project",
      liveDemoUrl: "https://countervisit-fde-project.vercel.app/",
      image: "/projects/counter-visit.png",
      featured: true,
      featuredOrder: 5,
    },
    {
      id: "customer-churn-prediction",
      slug: "customer-churn-prediction",
      title: "Customer Churn Prediction System",
      shortTitle: "Churn Prediction",
      category: "Data Science / ML",
      timeframe: "Apr–Jun 2026",
      status: "live",
      statusLabel: "Completed",
      role: "Sole builder",
      outcome: "A tuned AdaBoost model in a Flask app: 0.66 recall and 0.74 ROC-AUC on held-out customers.",
      problem: "Identify telecom customers likely to leave, so retention offers can reach them first.",
      solution: "Cleaning and EDA, one-hot encoding, SMOTE on the training split, comparison of several classifiers with randomized hyperparameter search, and a tuned AdaBoost model deployed in a Flask web app.",
      stack: ["Python", "Pandas", "NumPy", "Scikit-learn", "imbalanced-learn", "Flask", "HTML/CSS"],
      metrics: [
        { label: "Test ROC-AUC", value: "0.74", kind: "measured" },
        { label: "Churner recall", value: "0.66", kind: "measured" },
        { label: "Test accuracy", value: "78%", kind: "measured" },
        { label: "Customer records", value: "7,043", kind: "measured" },
      ],
      challenge: "Churners are the minority class",
      challengeSolution: "SMOTE applied only to training data, with models compared on recall, F1 and ROC-AUC rather than accuracy alone.",
      pipeline: [
        { id: "clean", label: "Cleaning and EDA", tech: "Pandas", rationale: "Understand churn drivers and fix data types." },
        { id: "encode", label: "Encoding", tech: "ColumnTransformer", rationale: "One-hot encode categorical features." },
        { id: "balance", label: "Balancing", tech: "SMOTE", rationale: "Balance the training split." },
        { id: "compare", label: "Model comparison", tech: "Scikit-learn / XGBoost", rationale: "Compare classifiers under one protocol." },
        { id: "tune", label: "Tuning", tech: "RandomizedSearchCV", rationale: "Select the final AdaBoost model." },
        { id: "serve", label: "Web app", tech: "Flask", rationale: "Enter customer details and get a prediction." },
      ],
      githubUrl: "https://github.com/iamvrvasanth/customer-churn-prediction-system",
      image: "/projects/customer-churn-prediction.png",
      featured: true,
      featuredOrder: 6,
    },
    {
      id: "hrone-attendance-api",
      slug: "hrone-attendance-api",
      title: "HRONE: Employee Attendance & Analytics API",
      shortTitle: "HRONE Attendance API",
      category: "Backend / Analytics",
      timeframe: "Oct 2026",
      status: "live",
      statusLabel: "Live demo",
      role: "Sole builder",
      outcome:
        "A validated FastAPI attendance system with 92 passing automated tests.",
      problem:
        "Build reliable attendance workflows and HR analytics without hiding validation, pagination, or query-performance trade-offs.",
      solution:
        "FastAPI and MongoDB API covering employee management, punch-in/out, regularization, work-hour rules, aggregation analytics, index design, explain plans, and CI.",
      stack: [
        "Python",
        "FastAPI",
        "MongoDB",
        "PyMongo",
        "Pydantic",
        "Pytest",
        "GitHub Actions",
      ],
      metrics: [
        { label: "Automated tests", value: "92 passing", kind: "measured" },
        {
          label: "CI fresh-clone validation",
          value: "Passing",
          kind: "measured",
        },
      ],
      challenge:
        "The API has to combine IST-aware attendance rules with predictable MongoDB query behavior.",
      challengeSolution:
        "Explicit validation and HTTP error handling, overnight-shift rules, aggregation pipelines, index design, and an explain endpoint for query-plan inspection.",
      pipeline: [
        {
          id: "api",
          label: "Attendance API",
          tech: "FastAPI",
          rationale:
            "Employee CRUD, punch workflows, filtering, pagination, sorting, and PATCH regularization.",
        },
        {
          id: "rules",
          label: "Business-rule engine",
          tech: "Python",
          rationale:
            "Work hours, late arrival, overtime, half-day, IST, overnight shifts, and attendance status.",
        },
        {
          id: "analytics",
          label: "MongoDB analytics",
          tech: "Aggregation pipelines",
          rationale:
            "Employee and department summaries, leaderboards, and attendance trends.",
        },
        {
          id: "performance",
          label: "Performance inspection",
          tech: "Indexes + explain endpoint",
          rationale:
            "Inspect query plans instead of guessing about filtering and sorting costs.",
        },
        {
          id: "quality",
          label: "Automated validation",
          tech: "Pytest + GitHub Actions",
          rationale:
            "Keep fresh-clone API behavior and regression coverage explicit.",
        },
      ],
      githubUrl:
        "https://github.com/iamvrvasanth/hrone-attendance-analytics-api",
      liveDemoUrl: "https://hrone-attendance-dashboard.vercel.app/",
      image: "/projects/hrone-attendance-api.png",
      featured: true,
      featuredOrder: 7,
    },
  ],
  certifications: [
    {
      id: "udemy-ds-ml-dl-nlp",
      title: "Complete Data Science, Machine Learning, DL, NLP Bootcamp",
      issuer: "Udemy · Krish Naik",
      date: "Oct 23, 2026",
      detail: "101.5 hrs",
      verifyUrl: "https://ude.my/UC-b8f96103-6648-4f9d-8270-01221ea799f3",
      certificatePdf: "/certifications/udemy-ds-ml-dl-nlp.pdf",
    },
    {
      id: "datacamp-ads",
      title: "Associate Data Scientist",
      issuer: "DataCamp",
      date: "Jul 2026",
    },
    {
      id: "kodekloud-devops",
      title: "DevOps Mastery Specialization",
      issuer: "KodeKloud via Coursera",
      date: "Apr 20, 2026",
      detail: "8 courses",
      verifyUrl: "https://coursera.org/verify/specialization/4TSM35HGLZ4L",
      certificatePdf: "/certifications/kodekloud-devops-mastery.pdf",
    },
    {
      id: "kodekloud-ansible",
      title: "Ansible for the Absolute Beginners",
      issuer: "KodeKloud via Coursera",
      date: "Mar 12, 2026",
      verifyUrl: "https://coursera.org/verify/6XR074IMC4CS",
      certificatePdf: "/certifications/kodekloud-ansible.pdf",
    },
    {
      id: "ibm-excel-data",
      title: "Excel Basics for Data Analysis",
      issuer: "IBM via Coursera",
      date: "Jan 26, 2026",
      verifyUrl: "https://coursera.org/verify/PA8YV7W62636",
      certificatePdf: "/certifications/ibm-excel-data-analysis.pdf",
    },
    {
      id: "aws-academy",
      title: "AWS Academy Cloud Architecting",
      issuer: "AWS Academy",
      date: "Sep 3, 2025",
      detail: "60 hrs",
      verifyUrl: "https://www.credly.com/go/IUoejRcH",
      certificatePdf: "/certifications/aws-cloud-architecting.pdf",
    },
    {
      id: "aws-cloud-foundations",
      title: "AWS Academy Cloud Foundations",
      issuer: "AWS Academy",
      date: "Sep 3, 2025",
      detail: "20 hrs",
      verifyUrl: "https://www.credly.com/go/KPgcEc0o",
      certificatePdf: "/certifications/aws-cloud-foundations.pdf",
    },
    {
      id: "rice-algo",
      title: "Algorithmic Thinking (Part 1)",
      issuer: "Rice University via Coursera",
      date: "Mar 16, 2025",
      verifyUrl: "https://coursera.org/verify/CJVYWPS9CICA",
      certificatePdf: "/certifications/rice-algorithmic-thinking-1.pdf",
    },
    {
      id: "codio-os-virtualization",
      title: "Intro to Operating Systems 1: Virtualization",
      issuer: "Codio via Coursera",
      date: "Mar 10, 2025",
      verifyUrl: "https://coursera.org/verify/HP7QWAOZA51U",
      certificatePdf: "/certifications/codio-os-virtualization.pdf",
    },
    {
      id: "hkust-se-uml",
      title: "Software Engineering: Modeling Software Systems using UML",
      issuer: "HKUST via Coursera",
      date: "Mar 9, 2025",
      verifyUrl: "https://coursera.org/verify/I7D5BJIIAB6G",
      certificatePdf: "/certifications/hkust-software-engineering-uml.pdf",
    },
    {
      id: "mg-scholarship",
      title: "Mahatma Gandhi Merit Scholarship",
      issuer: "Kumaraguru College of Technology",
      date: "2024–2025",
    },
    {
      id: "diploma-distinction",
      title: "First-Class Distinction, Diploma",
      issuer: "Thiagarajar Polytechnic College",
      date: "May 2024",
      detail: "CGPA 9.7/10",
    },
  ],
  noteStubs: [
    {
      slug: "why-shap-changed-how-i-explain-models",
      title: "Why SHAP changed how I explain models",
      status: "outline",
      outline: [
        "The gap between accuracy and actionable drivers",
        "What SHAP surfaced on churn-risk accounts",
        "How I present explanations to non-ML stakeholders",
        "Limits: correlation, leakage, and over-trusting plots",
      ],
    },
    {
      slug: "grounding-llm-answers-rag-interviewer",
      title: "Grounding LLM answers: what worked in my RAG interviewer",
      status: "outline",
      outline: [
        "Why free-form interview questions hallucinate skills",
        "Pydantic schemas as a hard gate on generation",
        "Retrieval distance and when to refuse",
        "What I would measure next in a production eval set",
      ],
    },
  ],
  chatbotSuggestedQuestions: [
    "What's his strongest NLP project?",
    "Has he deployed anything on AWS?",
    "Does he know SQL?",
    "What is the churn model's ROC-AUC?",
    "Is the RAG interviewer production-ready?",
    "Which skills are hands-on vs learning?",
  ],
};

export const featuredProjects = [...profile.projects]
  .filter((p) => p.featured)
  .sort((a, b) => a.featuredOrder - b.featuredOrder);

export function getProjectBySlug(slug: string): Project | undefined {
  return profile.projects.find((p) => p.slug === slug);
}

export function getSkillsByTier(tier: SkillTier): Skill[] {
  return profile.skills.filter((s) => s.tier === tier);
}

export function getProjectsForSkill(skillId: string): Project[] {
  const match = profile.skills.find((s) => s.id === skillId);
  if (!match) return [];
  return profile.projects.filter((p) => match.projectSlugs.includes(p.slug));
}

export function metricKindLabel(kind: MetricKind): string {
  if (kind === "projected") return "projected";
  if (kind === "self-reported") return "reported / self-measured";
  return "measured";
}

export const portfolioContent = {
  hero: {
    eyebrow: "Data Science · AI / ML · GenAI Engineering",
    headline: ["Vasanth V R.", "Applied AI & Data."],
    description:
      "I take messy questions, find the useful signal in the data, and ship end-to-end ML, NLP, and RAG systems people can actually use.",
    primaryAction: "Explore selected work",
    secondaryAction: "Start a conversation",
    scrollLabel: "Scroll to explore",
    portraitAlt: "Portrait of Vasanth V R",
  },
  about: {
    kicker: "01 / About",
    title: "Curiosity, rigor, and a bias for useful systems.",
    lead: "I like the space between a difficult question and a clear, verifiable answer.",
    closing: "Less noise. More signal.",
    educationLabel: "Education",
    certificationsLabel: "Certifications & honors",
    gradeLabel: "CGPA",
  },
  preloader: {
    countLabel: "/ 100",
    marker: "Portfolio · 2026",
    message: "Loading experience",
  },
  skills: {
    kicker: "02 / Capabilities",
    title: "Tools are only useful when they solve the right problem.",
    description:
      "Grouped honestly by hands-on project depth — click any tier or explore technologies used in shipped work.",
    firstMarquee: [
      "Python",
      "Machine learning",
      "NLP & ABSA",
      "RAG systems",
      "Agentic workflows",
      "Product thinking",
    ],
    secondMarquee: [
      "SQL",
      "Model evaluation",
      "FastAPI",
      "PyTorch",
      "ChromaDB",
      "Docker",
    ],
    bento: [
      {
        title: "Data & ML",
        description: "From raw tables and imbalanced splits to honest benchmarks.",
        category: "Data & ML",
        size: "large",
      },
      {
        title: "Deep Learning & NLP",
        description: "Multilingual transformers, emotion, sarcasm, and aspect polarity.",
        category: "Deep Learning & NLP",
        size: "small",
      },
      {
        title: "GenAI & RAG",
        description: "Grounded retrieval, typed tool calling, structured outputs, clear limits.",
        category: "GenAI & RAG",
        size: "small",
      },
      {
        title: "Serving & Cloud",
        description: "Reliable FastAPI and Flask services, dashboards, containers, and tests.",
        category: "Serving & Cloud",
        size: "medium",
      },
    ],
  },
  projects: {
    kicker: "03 / Selected work",
    title: "Seven systems, built and checked.",
    description:
      "End-to-end projects spanning agentic AI, RAG, multilingual NLP, analytics, offline-first web tools, and tested APIs. Every metric links back to repository evidence.",
    image: "/images/project-placeholder.svg",
    imageAlt: "Project cover placeholder",
    action: "Quick view",
    caseStudyAction: "Case study",
    caseStudyLabel: "CASE STUDY",
    mobileHint: "Filter by domain or open any project for architecture & metrics",
  },
  experience: {
    kicker: "04 / Experience & Education",
    title: "Where the work started.",
    description:
      "Customer-facing operations gave me my first lens into real failure modes — and pushed me toward data and AI.",
    educationLabel: "Education",
    experienceLabel: "Experience",
    gradeLabel: "CGPA",
  },
  contact: {
    kicker: "05 / Contact",
    title: "Have a thoughtful problem in mind?",
    description:
      "Open to Data Science, AI/ML, and GenAI internships for 2027. Share a little context and I’ll get back to you.",
    nameLabel: "Your name",
    emailLabel: "Email address",
    messageLabel: "A little about the role or project",
    action: "Send message",
    success: "Message sent — I'll reply soon.",
  },
  footer: {
    wordmark: "Vasanth V R",
    note: "Built with clarity & evidence.",
    copyright: "© 2026",
  },
} as const;

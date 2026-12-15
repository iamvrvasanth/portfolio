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
  /** Placeholder until owner supplies a real verify URL */
  verifyUrl?: string;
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
  photoPath: "/portrait.png",
  lastUpdated: "2026-10-07",
  siteRepoUrl: "https://github.com/iamvrvasanth/portfolio",
  navSections: [
    { id: "hero", label: "Home", href: "/#hero" },
    { id: "about", label: "About", href: "/#about" },
    { id: "skills", label: "Skills", href: "/#skills" },
    { id: "projects", label: "Projects", href: "/#projects" },
    { id: "experience", label: "Experience", href: "/#experience" },
    { id: "testimonials", label: "Notes", href: "/#testimonials" },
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
      href: "mailto:vrvasanth1234@gmail.com",
    },
  ],
  metricsWall: [
    {
      id: "f1-absa",
      label: "F1-score (multilingual ABSA)",
      value: 89.4,
      displayValue: "89.4%",
      suffix: "%",
      decimals: 1,
      kind: "measured",
      sourceProjectSlug: "full-sentiment-ai",
    },
    {
      id: "roc-auc",
      label: "ROC-AUC (churn prediction)",
      value: 0.88,
      displayValue: "0.88",
      decimals: 2,
      kind: "measured",
      sourceProjectSlug: "customer-churn-prediction",
    },
    {
      id: "latency",
      label: "Inference latency (REST API)",
      value: 120,
      displayValue: "sub-120 ms",
      prefix: "sub-",
      suffix: " ms",
      kind: "measured",
      sourceProjectSlug: "full-sentiment-ai",
    },
    {
      id: "reviews",
      label: "Reviews processed",
      value: 50000,
      displayValue: "50,000+",
      suffix: "+",
      kind: "measured",
      sourceProjectSlug: "full-sentiment-ai",
    },
    {
      id: "rag-chunks",
      label: "Chunk semantic knowledge base",
      value: 2800,
      displayValue: "2,800+",
      suffix: "+",
      kind: "measured",
      sourceProjectSlug: "rag-interviewer",
    },
    {
      id: "churn-recall",
      label: "Recall improvement (churn-risk)",
      value: 22,
      displayValue: "22%",
      suffix: "%",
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
    skill("shap", "SHAP", 1, "Data & ML", ["customer-churn-prediction"]),
    skill("smote", "SMOTE", 1, "Data & ML", ["customer-churn-prediction"]),
    skill("gridsearch", "GridSearchCV", 1, "Data & ML", [
      "customer-churn-prediction",
    ]),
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
      "customer-churn-prediction",
    ]),
    skill("dash", "Dash", 1, "Serving & Cloud", ["rfm-segmentation"]),
    skill("ec2", "AWS EC2", 1, "Serving & Cloud", ["full-sentiment-ai"]),
    skill("s3", "AWS S3", 1, "Serving & Cloud", ["full-sentiment-ai"]),
    skill("git", "Git / GitHub", 1, "Analytics & Tools", [
      "rag-interviewer",
      "full-sentiment-ai",
      "customer-churn-prediction",
      "rfm-segmentation",
      "food-donation",
    ]),
    skill("php", "PHP", 1, "Web", ["food-donation"]),
    skill("mysql", "MySQL", 1, "Web", ["food-donation"]),
    skill("html-css-js", "HTML / CSS / JavaScript", 1, "Web", [
      "food-donation",
    ]),

    // Tier 2 — Working knowledge
    skill("fastapi", "FastAPI", 2, "Serving & Cloud", ["rag-interviewer"]),
    skill("tensorflow", "TensorFlow", 2, "Deep Learning & NLP", []),
    skill("keras", "Keras", 2, "Deep Learning & NLP", []),
    // TODO(VERIFY): confirm Docker usage on Sentiment/Churn before promoting to Tier 1
    skill("docker", "Docker", 2, "Serving & Cloud", []),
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
      id: "rag-interviewer",
      slug: "rag-interviewer",
      title: "RAG-Powered Resume-Aware AI Interviewer",
      shortTitle: "RAG Interviewer",
      category: "Generative AI / RAG",
      timeframe: "Feb 2026 – Present",
      status: "prototype",
      statusLabel: "Prototype / in development",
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
        "BERT",
        "FastAPI",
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
          tech: "BERT",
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
      featured: true,
      featuredOrder: 1,
      verifyNotes: [
        "TODO(VERIFY): provide live demo URL when available",
        "Status must remain Prototype — do not claim production deployment",
      ],
    },
    {
      id: "full-sentiment-ai",
      slug: "full-sentiment-ai",
      title: "Full Sentiment AI: Multilingual Aspect-Based Sentiment Engine",
      shortTitle: "Full Sentiment AI",
      category: "NLP / Deep Learning / MLOps",
      timeframe: "Jun–Aug 2026",
      status: "live",
      statusLabel: "Live",
      role: "Sole builder",
      outcome: "Multilingual sentiment at 89.4% F1, served in under 120 ms.",
      problem:
        "Aspect-level sentiment for English, Tamil and code-mixed customer reviews.",
      solution:
        "Fine-tuned BERT-based Transformer ABSA pipeline served as a low-latency REST API.",
      stack: [
        "Python",
        "PyTorch",
        "Hugging Face Transformers",
        "NLTK",
        "Flask",
        "AWS EC2",
        "AWS S3",
      ],
      metrics: [
        { label: "F1-score", value: "89.4%", kind: "measured" },
        {
          label: "Lift over baseline",
          value: "+14%",
          kind: "measured",
        },
        {
          label: "OOV artifact reduction",
          value: "28%",
          kind: "measured",
        },
        {
          label: "Prediction latency",
          value: "sub-120 ms",
          kind: "measured",
        },
        {
          label: "Reviews",
          value: "50,000+",
          kind: "measured",
        },
      ],
      pipeline: [
        {
          id: "raw",
          label: "Raw reviews",
          tech: "Multilingual corpus",
          rationale: "English, Tamil, and code-mixed customer text.",
        },
        {
          id: "nltk",
          label: "Normalization / tokenization",
          tech: "NLTK",
          rationale: "Reduce OOV artifacts before subword encoding.",
        },
        {
          id: "subword",
          label: "Subword tokenization",
          tech: "HF tokenizer",
          rationale: "Prepare inputs for BERT fine-tuning.",
        },
        {
          id: "train",
          label: "BERT fine-tuning",
          tech: "PyTorch",
          rationale: "Aspect-based sentiment with confirmed PyTorch stack.",
        },
        {
          id: "eval",
          label: "F1 evaluation",
          tech: "Holdout metrics",
          rationale: "Report 89.4% F1 vs baseline.",
        },
        {
          id: "api",
          label: "Flask REST API",
          tech: "Flask",
          rationale: "Expose real-time inference over HTTP.",
        },
        {
          id: "deploy",
          label: "AWS hosting",
          tech: "EC2 + S3",
          rationale: "Serve API and store model artifacts.",
        },
      ],
      githubUrl: "https://github.com/iamvrvasanth/full-sentiment-ai",
      featured: true,
      featuredOrder: 2,
      verifyNotes: [
        "TODO(VERIFY): confirm Docker usage before listing Docker in stack",
        "TODO(VERIFY): provide live EC2 / HF Spaces demo URL",
      ],
    },
    {
      id: "customer-churn-prediction",
      slug: "customer-churn-prediction",
      title: "Customer Churn Prediction System",
      shortTitle: "Churn Prediction",
      category: "Data Science / ML",
      timeframe: "Apr–Jun 2026",
      status: "live",
      statusLabel: "Live",
      role: "Sole builder",
      outcome: "Churn risk scored at 0.88 ROC-AUC with explainable drivers.",
      problem: "Forecast subscriber churn risk to support retention.",
      solution:
        "End-to-end pipeline: cleaning → SMOTE for 80:20 imbalance → scaling/encoding → benchmarking (Random Forest, XGBoost, SVM, Logistic Regression) via GridSearchCV → SHAP interpretability → Streamlit dashboard.",
      stack: [
        "Python",
        "Pandas",
        "NumPy",
        "SQL",
        "Scikit-learn",
        "XGBoost",
        "SHAP",
        "Streamlit",
      ],
      metrics: [
        { label: "ROC-AUC", value: "0.88", kind: "measured" },
        {
          label: "Recall improvement on churn-risk accounts",
          value: "22%",
          kind: "measured",
        },
        {
          label: "Customer records",
          value: "10,000+",
          kind: "measured",
        },
      ],
      pipeline: [
        {
          id: "clean",
          label: "Cleaning",
          tech: "Pandas + SQL",
          rationale: "Prepare subscriber features without leakage.",
        },
        {
          id: "smote",
          label: "SMOTE balancing",
          tech: "SMOTE (80:20)",
          rationale: "Address class imbalance before training.",
        },
        {
          id: "prep",
          label: "Scaling / encoding",
          tech: "Scikit-learn",
          rationale: "Make features model-ready across estimators.",
        },
        {
          id: "bench",
          label: "Model benchmarking",
          tech: "RF / XGBoost / SVM / LogReg + GridSearchCV",
          rationale: "Compare estimators under the same protocol.",
        },
        {
          id: "shap",
          label: "SHAP interpretability",
          tech: "SHAP",
          rationale: "Explain churn drivers for retention actions.",
        },
        {
          id: "ui",
          label: "Streamlit dashboard",
          tech: "Streamlit",
          rationale: "Expose scores and explanations to stakeholders.",
        },
      ],
      githubUrl:
        "https://github.com/iamvrvasanth/customer-churn-prediction-system",
      featured: true,
      featuredOrder: 3,
      verifyNotes: [
        "TODO(VERIFY): confirm whether Flask API was used in Churn project",
        "TODO(VERIFY): provide Streamlit Community Cloud demo URL",
        "Do not cite older 85% accuracy — lead with ROC-AUC 0.88 and 22% recall",
      ],
    },
    {
      id: "rfm-segmentation",
      slug: "rfm-segmentation",
      title: "Customer Segmentation using RFM + Clustering",
      shortTitle: "RFM Segmentation",
      category: "Data Analytics / Unsupervised ML",
      timeframe: "Jun–Oct 2025",
      status: "live",
      statusLabel: "Live",
      role: "Sole builder",
      outcome:
        "Four behavior segments from RFM + validated clustering on 1,000+ transactions.",
      problem: "Segment retail customers by purchasing behavior.",
      solution:
        "RFM feature engineering (Python+SQL), StandardScaler, benchmark of 8 clustering configurations (K-Means, Gaussian Mixture, Agglomerative, DBSCAN) scored with Silhouette, Calinski-Harabasz, Davies-Bouldin; chose 4-cluster K-Means mapped to Potential Loyalists / At Risk / New Customers; interactive Dash dashboard with real-time filtering.",
      stack: ["Python", "SQL", "Scikit-learn", "Dash"],
      metrics: [
        {
          label: "Transactions",
          value: "1,000+",
          kind: "measured",
        },
        {
          label: "Clustering configurations × validation metrics",
          value: "8 × 3",
          kind: "measured",
        },
        {
          label: "Projected retention improvement",
          value: "15%",
          kind: "projected",
        },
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
      featured: true,
      featuredOrder: 4,
      verifyNotes: ["TODO(VERIFY): provide live Dash / demo URL"],
    },
    {
      id: "hrone-attendance-api",
      slug: "hrone-attendance-api",
      title: "HRONE: Employee Attendance & Analytics API",
      shortTitle: "HRONE Attendance API",
      category: "Backend / Analytics",
      timeframe: "Oct 2026",
      status: "prototype",
      statusLabel: "Prototype / API",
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
        {
          label: "Load capacity",
          value: "Design target",
          kind: "projected",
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
      featured: true,
      featuredOrder: 5,
      verifyNotes: [
        "The 100,000-record figure is a design target, not a measured load test.",
        "Do not claim cloud deployment: the Azure deployment attempt failed.",
        "TODO(VERIFY): provide a hosted API docs URL only if deployed.",
      ],
    },
    {
      id: "student-agent",
      slug: "student-agent",
      title:
        "Student Agent: Autonomous AI System Agent for Academic Assistance",
      shortTitle: "Student Agent",
      category: "Agentic AI / Desktop",
      timeframe: "Aug 2026 – Present",
      status: "prototype",
      statusLabel: "Team capstone / prototype",
      role: "Team of 4 — contribution to be confirmed",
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
      featured: true,
      featuredOrder: 6,
      verifyNotes: [
        "Team members: Deebakbalaji M, Navinraj S, Rakshak M P, Vasanth V R.",
        "Describe personal contribution carefully until the module ownership is confirmed.",
        "Phase II formal user study is planned; current demo runs on the developer laptop.",
        "TODO(VERIFY): provide repository and demo-video links.",
      ],
    },
    {
      id: "food-donation",
      slug: "food-donation",
      title: "Food Donation Management System",
      shortTitle: "Food Donation System",
      category: "Full-Stack Web",
      timeframe: "Mar–May 2025",
      status: "live",
      statusLabel: "Live",
      role: "Sole builder",
      outcome:
        "Donation tracking with a reported 40% operational-efficiency improvement.",
      problem:
        "Coordinate donations, deliveries, and orphanage needs in one place.",
      solution:
        "Web platform to track donations, deliveries and orphanage needs with real-time DB operations and feedback management.",
      stack: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
      metrics: [],
      pipeline: [
        {
          id: "ui",
          label: "Web UI",
          tech: "HTML / CSS / JS",
          rationale: "Capture donations, deliveries, and feedback.",
        },
        {
          id: "app",
          label: "Application logic",
          tech: "PHP",
          rationale: "Orchestrate CRUD flows for operators.",
        },
        {
          id: "db",
          label: "Persistence",
          tech: "MySQL",
          rationale: "Real-time DB operations for needs and deliveries.",
        },
      ],
      featured: true,
      featuredOrder: 7,
      verifyNotes: [
        "TODO(VERIFY): confirm Food Donation live link still works",
      ],
    },
  ],
  certifications: [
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
      date: "Apr 2026",
    },
    {
      id: "aws-academy",
      title: "AWS Academy Cloud Architecting",
      issuer: "AWS Academy",
      date: "Sep 2025",
      detail: "60 hrs",
    },
    {
      id: "rice-algo",
      title: "Algorithmic Thinking Part 1",
      issuer: "Rice University",
      date: "Mar 2025",
    },
    {
      id: "mg-scholarship",
      // TODO(VERIFY): confirm scholarship name/year wording with owner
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
    eyebrow: "Independent data, AI & product engineering",
    headline: ["Build for clarity.", "Make it matter."],
    description:
      "I turn complex data and machine-learning ideas into thoughtful, useful products.",
    primaryAction: "Explore selected work",
    secondaryAction: "Start a conversation",
    scrollLabel: "Scroll to explore",
    portraitAlt: "Portrait of the portfolio owner",
    chips: ["Python", "SQL", "Power BI", "ML"],
  },
  about: {
    kicker: "01 / About",
    title: "Curiosity, craft, and a bias for useful work.",
    lead: "I like the space between a difficult question and a clear answer.",
    closing: "A little less noise. A little more signal.",
    educationLabel: "Education",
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
      "A practical toolkit across data, machine learning, product interfaces, and deployment.",
    firstMarquee: [
      "Python",
      "Machine learning",
      "Data storytelling",
      "NLP",
      "RAG systems",
      "Product thinking",
    ],
    secondMarquee: [
      "SQL",
      "Model evaluation",
      "FastAPI",
      "PyTorch",
      "Explainability",
      "Experimentation",
    ],
    bento: [
      {
        title: "Data & analytics",
        description: "From raw tables to trustworthy decisions.",
        category: "Data & ML",
        size: "large",
      },
      {
        title: "Applied AI",
        description: "Models built around real user needs.",
        category: "Deep Learning & NLP",
        size: "small",
      },
      {
        title: "Generative systems",
        description: "Grounded retrieval, structured output, clear limits.",
        category: "GenAI & RAG",
        size: "small",
      },
      {
        title: "Shipping & serving",
        description: "Reliable APIs and useful interfaces.",
        category: "Serving & Cloud",
        size: "medium",
      },
    ],
  },
  projects: {
    kicker: "03 / Selected work",
    title: "A few things, made real.",
    description:
      "A selection of experiments and end-to-end systems. Choose an action to open a case study or repository.",
    image: "/images/project-placeholder.svg",
    imageAlt: "Abstract project cover placeholder",
    action: "Open project",
    caseStudyLabel: "CASE STUDY",
    mobileHint: "Choose an action to view project details",
  },
  experience: {
    kicker: "04 / Experience",
    title: "Where the work started.",
    description:
      "A timeline of the roles and learning that shaped the way I build.",
    educationLabel: "Education",
    experienceLabel: "Experience",
    gradeLabel: "CGPA",
  },
  testimonials: {
    kicker: "05 / Notes from others",
    title: "Good work is a team sport.",
    description:
      "Placeholder cards for future, permissioned testimonials. Replace these with approved quotes before publishing.",
    items: [
      {
        quote: "Add a real, approved testimonial here.",
        name: "Collaborator name",
        role: "Role · Organization",
      },
      {
        quote: "Add a second real, approved testimonial here.",
        name: "Collaborator name",
        role: "Role · Organization",
      },
      {
        quote: "Add a third real, approved testimonial here.",
        name: "Collaborator name",
        role: "Role · Organization",
      },
    ],
  },
  contact: {
    kicker: "06 / Contact",
    title: "Have a thoughtful problem in mind?",
    description:
      "Share a little context. This prototype prepares an email draft on your device; it does not send or store submissions.",
    nameLabel: "Your name",
    emailLabel: "Email address",
    messageLabel: "A little about the project",
    action: "Prepare email",
    success:
      "Your email draft is ready. Review it in your mail app and press Send when you're ready.",
    error: "Please complete all fields with a valid email address.",
  },
  footer: {
    wordmark: "Vasanth",
    note: "Made with intention.",
    copyright: "© 2026",
  },
} as const;

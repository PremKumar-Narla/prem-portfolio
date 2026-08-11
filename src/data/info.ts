export const profile = {
  name: "Premkumar Narla",
  short: "Prem",
  pronouns: "He/Him",
  title: "AI/ML Engineer",
  company: "Tempus AI",
  tagline: "Building production ML and LLM systems.",
  location: "Illinois, USA",
  workLocation: "Illinois, USA",
  openToWork: true,
  emailPersonal: "premkumarn2905@gmail.com",
  emailWork: "",
  avatar: "https://avatars.githubusercontent.com/PremKumar-Narla", // GitHub profile photo
  githubRepoCount: 3,
  about: [
    "I'm an AI/ML engineer with 4+ years building and deploying intelligent systems — large language models, retrieval-augmented architectures, and the data pipelines that feed them. My focus is turning unstructured, high-volume data into something a model can actually reason over.",
    "At Tempus AI I work on a clinical-intelligence platform: a RAG layer over EHR and genomic data, domain-adapted NLP for medical entities, and the distributed Spark pipelines and real-time inference APIs that keep it all running in production.",
    "Before healthcare, I spent years on fraud detection and churn modeling across finance and telecom — streaming pipelines on Kafka, gradient-boosted models on SageMaker, and the MLOps discipline that keeps models honest after they ship.",
  ],
} as const;

export const socials = [
  { label: "GitHub", href: "https://github.com/PremKumar-Narla" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/premkumar2905/" },
] as const;

export const currentlyShipping = [
  {
    title: "Retrieval-augmented clinical intelligence",
    body:
      "A unified retrieval architecture over EHR and genomic datasets in Google Cloud Storage — LangChain and FAISS feeding transformer embeddings on Vertex AI. Better embedding relevance lifted clinical document retrieval accuracy by 21%.",
    quote: "A retrieval system is only as good as the context it surfaces.",
    iconKey: "eval",
  },
  {
    title: "Distributed healthcare data pipelines",
    body:
      "Spark and Delta Lake on Databricks with upstream ingestion through GCP Pub/Sub — cutting preprocessing effort by 26% across multimodal healthcare datasets while keeping the feature layer reproducible.",
    quote: "The model is the easy part. The pipeline feeding it is the job.",
    iconKey: "orchestration",
  },
  {
    title: "Real-time inference & model lifecycle",
    body:
      "FastAPI inference services in Docker on GCP, with MLflow and Vertex AI experiment tracking underneath — query latency down from 2.4s to 1.9s and deployment cycles stabilized across multiple clinical models.",
    quote: "Reproducibility is what separates a demo from production.",
    iconKey: "telemetry",
  },
] as const;

export type ExperienceRole = {
  title: string;
  type: string;
  dates: string;
  duration: string;
  bullets: string[];
  skills: string[];
};

export type Experience = {
  company: string;
  location: string;
  locationType: string;
  totalDuration: string;
  href?: string;
  logo?: string;
  roles: ExperienceRole[];
};

export const experiences: Experience[] = [
  {
    company: "Tempus AI",
    location: "Remote, USA",
    locationType: "Remote",
    totalDuration: "11 mos",
    href: "https://www.tempus.com",
    logo: "https://www.google.com/s2/favicons?domain=tempus.com&sz=256",
    roles: [
      {
        title: "AI/ML Engineer",
        type: "Full-time",
        dates: "Jul 2025 — Present",
        duration: "11 mos",
        bullets: [
          "Designed an end-to-end clinical intelligence platform with LangChain and FAISS, structuring EHR and genomic datasets in Google Cloud Storage into a unified retrieval architecture for oncology queries.",
          "Built a retrieval-augmented generation pipeline on transformer embeddings and Hugging Face models, deployed on Vertex AI — improved embedding relevance increased clinical document retrieval accuracy by 21%.",
          "Developed domain-specific NLP models with PyTorch and BERT, validated on Vertex AI pipelines, expanding structured medical entity coverage by 17% across oncology datasets.",
          "Engineered distributed pipelines with Apache Spark and Delta Lake on Databricks (GCP Pub/Sub ingestion), reducing preprocessing effort by 26% for multimodal healthcare data.",
          "Deployed real-time inference APIs with FastAPI and Docker on GCP, reducing query latency from 2.4s to 1.9s in production clinical applications.",
          "Implemented model lifecycle management with MLflow and Vertex AI experiment tracking, stabilizing deployment cycles across multiple clinical AI models.",
        ],
        skills: ["LangChain", "FAISS", "Vertex AI", "PyTorch", "BERT", "Spark", "Delta Lake", "FastAPI", "MLflow"],
      },
    ],
  },
  {
    company: "HCL Tech",
    location: "Remote, India",
    locationType: "Remote",
    totalDuration: "1 yr 10 mos",
    href: "https://www.hcltech.com",
    logo: "https://www.google.com/s2/favicons?domain=hcltech.com&sz=256",
    roles: [
      {
        title: "AI/ML Engineer",
        type: "Full-time",
        dates: "Mar 2022 — Dec 2023",
        duration: "1 yr 10 mos",
        bullets: [
          "Designed a fraud-detection framework with Scikit-learn and XGBoost, modeling transaction risk from behavioral and temporal signals — improving identification of high-risk activity by 19%.",
          "Built real-time streaming pipelines with Apache Kafka and Airflow, ingesting and orchestrating transaction events at over 1.2 million records daily.",
          "Implemented PySpark ETL on AWS S3 and EC2, cutting batch processing time from 3.5h to 2.6h while producing feature-engineered datasets.",
          "Deployed models via AWS SageMaker with monitoring pipelines that reduced performance-degradation incidents by 14% across release cycles.",
          "Optimized Snowflake queries and data models, bringing average response time down from 11s to 7s for fraud and compliance workflows.",
          "Built Tableau dashboards for fraud patterns, improving investigation turnaround by 22%; feature engineering lowered false-positive alerts by 16%.",
        ],
        skills: ["XGBoost", "Scikit-learn", "Kafka", "Airflow", "PySpark", "AWS SageMaker", "Snowflake", "Tableau"],
      },
    ],
  },
  {
    company: "TCS",
    location: "Remote, India",
    locationType: "Remote",
    totalDuration: "1 yr 8 mos",
    href: "https://www.tcs.com",
    logo: "https://www.google.com/s2/favicons?domain=tcs.com&sz=256",
    roles: [
      {
        title: "ML Engineer",
        type: "Full-time",
        dates: "Jul 2020 — Feb 2022",
        duration: "1 yr 8 mos",
        bullets: [
          "Designed a churn-prediction framework with Python and logistic regression, analyzing usage and billing behavior to surface early churn signals across large telecom datasets.",
          "Built ingestion and transformation pipelines with Azure Data Factory, centralizing structured customer data into Azure Data Lake Storage.",
          "Trained models with Scikit-learn and LightGBM, improving churn-prediction recall by 18% via feature engineering on tenure, recharge, and service-interaction history.",
          "Orchestrated training and batch scoring with Azure ML, generating weekly churn scores for 850,000+ customer records.",
          "Deployed REST scoring services with Flask on Azure Kubernetes Service (AKS), integrating with CRM systems for targeted retention campaigns.",
          "Validated models with cross-validation, reducing prediction variance and contributing to a 12% increase in customer retention.",
        ],
        skills: ["Python", "LightGBM", "Azure ML", "Azure Data Factory", "AKS", "Flask"],
      },
    ],
  },
];

export type Project = {
  name: string;
  kind: "Agentic AI" | "GenAI App" | "Tooling" | "Research";
  year: string;
  summary: string;
  stack: string[];
  repo?: string;
  demo?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: "Production-Grade RAG System",
    kind: "GenAI App",
    year: "2026",
    summary:
      "RAG pipeline taken from prototype to shippable — hybrid retrieval (BM25 + dense vectors) merged via Reciprocal Rank Fusion, cross-encoder reranking, citation-enforced grounding, and a RAGAS evaluation suite wired into GitHub Actions quality gates.",
    stack: ["LangGraph", "ChromaDB", "sentence-transformers", "BM25", "GPT-4o-mini", "RAGAS", "Streamlit"],
    repo: "https://github.com/PremKumar-Narla/production-rag-system",
    featured: true,
  },
  {
    name: "FraudGuard AI",
    kind: "Tooling",
    year: "2026",
    summary:
      "Real-time transaction fraud detection — gradient-boosted models scoring events over a Kafka stream, modeling risk from behavioral and temporal signals with feature engineering tuned to cut false positives while catching high-risk activity.",
    stack: ["XGBoost", "Scikit-learn", "Kafka", "PySpark", "Python"],
    repo: "https://github.com/PremKumar-Narla/fraudguard-ai",
    featured: true,
  },
  {
    name: "TensorFlow Deep Learning Lab",
    kind: "Research",
    year: "2026",
    summary:
      "Hands-on deep-learning study — dense nets and CNNs with tf.data pipelines, custom gradient training loops, intermediate-activation visualization, and a focal-loss implementation for class imbalance (CNN at 99.09% accuracy).",
    stack: ["TensorFlow", "Keras", "NumPy", "Matplotlib", "Python"],
    repo: "https://github.com/PremKumar-Narla/tensorflow-mnist-learning",
  },
];

export type Tool = { name: string; slug?: string };

export const techStack: {
  category: string;
  era: "Now" | "Earlier";
  iconKey: "genai" | "ml" | "data" | "mlops" | "cloud" | "lang";
  tagline: string;
  tools: Tool[];
}[] = [
  {
    category: "Generative AI & NLP",
    era: "Now",
    iconKey: "genai",
    tagline: "The day-to-day at Tempus AI.",
    tools: [
      { name: "LLMs" },
      { name: "LangChain", slug: "langchain" },
      { name: "RAG" },
      { name: "Hugging Face", slug: "huggingface" },
      { name: "Transformers" },
      { name: "BERT" },
      { name: "GPT", slug: "openai" },
      { name: "FAISS" },
      { name: "Pinecone", slug: "pinecone" },
      { name: "LoRA" },
      { name: "NER" },
      { name: "Prompt Engineering" },
    ],
  },
  {
    category: "Machine Learning",
    era: "Now",
    iconKey: "ml",
    tagline: "From research to reliable models.",
    tools: [
      { name: "PyTorch", slug: "pytorch" },
      { name: "TensorFlow", slug: "tensorflow" },
      { name: "Scikit-learn", slug: "scikitlearn" },
      { name: "Keras", slug: "keras" },
      { name: "XGBoost" },
      { name: "LightGBM" },
      { name: "Time Series" },
      { name: "Anomaly Detection" },
      { name: "SHAP" },
    ],
  },
  {
    category: "Data Engineering & Big Data",
    era: "Now",
    iconKey: "data",
    tagline: "High-volume, distributed by default.",
    tools: [
      { name: "Apache Spark", slug: "apachespark" },
      { name: "PySpark", slug: "apachespark" },
      { name: "Databricks", slug: "databricks" },
      { name: "Delta Lake" },
      { name: "Apache Kafka", slug: "apachekafka" },
      { name: "Airflow", slug: "apacheairflow" },
      { name: "Snowflake", slug: "snowflake" },
      { name: "BigQuery", slug: "googlebigquery" },
    ],
  },
  {
    category: "MLOps & Deployment",
    era: "Now",
    iconKey: "mlops",
    tagline: "Getting models to behave in production.",
    tools: [
      { name: "MLflow", slug: "mlflow" },
      { name: "Docker", slug: "docker" },
      { name: "Kubernetes", slug: "kubernetes" },
      { name: "FastAPI", slug: "fastapi" },
      { name: "CI/CD" },
      { name: "GitHub Actions", slug: "githubactions" },
      { name: "Model Monitoring" },
      { name: "Drift Detection" },
    ],
  },
  {
    category: "Cloud Platforms",
    era: "Now",
    iconKey: "cloud",
    tagline: "Multi-cloud, container-first.",
    tools: [
      { name: "AWS", slug: "amazonwebservices" },
      { name: "GCP", slug: "googlecloud" },
      { name: "Azure", slug: "microsoftazure" },
      { name: "SageMaker" },
      { name: "Vertex AI" },
      { name: "GKE" },
    ],
  },
  {
    category: "Programming & Analytics",
    era: "Now",
    iconKey: "lang",
    tagline: "The fundamentals under everything.",
    tools: [
      { name: "Python", slug: "python" },
      { name: "SQL" },
      { name: "Scala", slug: "scala" },
      { name: "NumPy", slug: "numpy" },
      { name: "Pandas", slug: "pandas" },
      { name: "Git", slug: "git" },
      { name: "Power BI", slug: "powerbi" },
      { name: "Tableau", slug: "tableau" },
    ],
  },
];

export type Education = {
  institution: string;
  short: string;
  location: string;
  degree: string;
  specialization?: string;
  dates: string;
  grade?: string;
  description?: string;
  skills?: string[];
  highlights?: string[];
};

export const education: Education[] = [
  {
    institution: "Eastern Illinois University",
    short: "EIU",
    location: "Illinois, USA",
    degree: "M.S., Computer Technology",
    dates: "Jan 2024 — Dec 2025",
    description:
      "Graduate study in Computer Technology — coursework spanning machine learning, data systems, and applied software engineering, completed alongside my move into healthcare AI in the U.S.",
    skills: ["Machine Learning", "Data Systems", "+ more"],
    highlights: [],
  },
  {
    institution: "Acharya Nagarjuna University",
    short: "ANU",
    location: "Andhra Pradesh, India",
    degree: "B.Tech, Computer Science & Technology",
    dates: "Sep 2016 — Sep 2020",
    description:
      "Undergraduate engineering in Computer Science & Technology — the foundation in algorithms, statistics, and programming that my ML career is built on.",
    skills: ["Algorithms", "Statistics", "+ more"],
    highlights: [],
  },
];

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Projects", href: "/projects" },
  { label: "Writing", href: "/writing" },
  { label: "Contact", href: "/contact" },
] as const;

export const writingIntro = {
  blurb:
    "I share working notes on LinkedIn — what I'm learning building LLM and ML systems in production. No newsletter, no Substack. Just notes that occasionally land.",
  linkedinHandle: "in/premkumar2905",
  linkedinFeed:
    "https://www.linkedin.com/in/premkumar2905/recent-activity/all/",
};

export const postTopics = [
  "Retrieval-Augmented Generation",
  "LLMs in Healthcare",
  "MLOps & Model Monitoring",
  "Fraud & Anomaly Detection",
  "Distributed Data Pipelines",
  "Model Evaluation & Drift",
];

export type Post = {
  title: string;
  excerpt: string;
  date: string;
  href: string;
  topics: string[];
};

// Add real LinkedIn posts here as you publish them — the Writing page renders
// them automatically and falls back to a "follow on LinkedIn" card when empty.
export const posts: Post[] = [];

export const heroStats = [
  { value: "4", unit: "+", label: "Years in AI/ML", hint: "Healthcare · finance · telecom" },
  { value: "3", label: "Companies", hint: "TCS → HCL Tech → Tempus AI" },
  { value: "1.2M", unit: "+", label: "Records / day", hint: "Real-time fraud streams at HCL" },
  { value: "21", unit: "%↑", label: "Retrieval accuracy", hint: "Clinical RAG at Tempus AI" },
];

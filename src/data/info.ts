export const profile = {
  name: "Premkumar Narla",
  short: "Prem",
  pronouns: "He/Him",
  title: "AI/ML Engineer",
  company: "project44",
  tagline: "Building production ML systems for real-time logistics intelligence.",
  location: "Illinois, USA",
  workLocation: "Illinois, USA",
  openToWork: true,
  emailPersonal: "premkumarnarla835@gmail.com",
  emailWork: "",
  avatar: "https://avatars.githubusercontent.com/PremKumar-Narla", // GitHub profile photo
  githubRepoCount: 3,
  about: [
    "I'm an AI/ML engineer with 4+ years building data-intensive systems through PySpark pipelines, large-scale feature engineering, and predictive modeling. I apply gradient boosting, time-series methods, and transformer-based NLP to uncover patterns in high-volume structured and unstructured data.",
    "At project44 I build real-time logistics intelligence: streaming PySpark pipelines on Databricks ingest Kafka carrier updates and GPS signals, feeding hybrid gradient-boosting and time-series models that power delay prediction and exception classification, served through FastAPI inference on Docker and EC2.",
    "Before logistics, I built seller-ranking and catalog-quality systems at Meesho for a marketplace with millions of listings, and demand-forecasting pipelines at Udaan for wholesale inventory planning — the throughline being scalable inference services and the MLOps discipline that keeps models honest after they ship.",
  ],
} as const;

export const socials = [
  { label: "GitHub", href: "https://github.com/PremKumar-Narla" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/premkumar2905/" },
] as const;

export const currentlyShipping = [
  {
    title: "Real-time delay prediction",
    body:
      "Streaming pipelines on PySpark and Databricks ingest Kafka carrier updates and GPS signals in real time. Hybrid gradient-boosting and time-series models built on top improved early delay detection accuracy by 14% across high-variability shipment lanes.",
    quote: "The best prediction is the one that beats the disruption to the dashboard.",
    iconKey: "eval",
  },
  {
    title: "Feature pipelines from transit data",
    body:
      "Historical transit data, dwell-time distributions, and route-deviation signals stored in S3 feed a feature layer that holds up across multi-region logistics networks — the same features, reliably, wherever a shipment moves.",
    quote: "The model is the easy part. The pipeline feeding it is the job.",
    iconKey: "orchestration",
  },
  {
    title: "Inference at shipment scale",
    body:
      "FastAPI inference services in Docker on EC2 handle high-throughput requests at sub-120ms latency, while MLflow tracks prediction drift and retraining triggers as transit patterns shift season to season.",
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
    company: "project44",
    location: "Remote, USA",
    locationType: "Remote",
    totalDuration: "1 yr 1 mo",
    href: "https://www.project44.com",
    logo: "https://www.google.com/s2/favicons?domain=project44.com&sz=256",
    roles: [
      {
        title: "AI/ML Engineer",
        type: "Full-time",
        dates: "Jul 2025 — Present",
        duration: "1 yr 1 mo",
        bullets: [
          "Built streaming data pipelines using PySpark on Databricks, integrating Kafka event streams to process carrier updates and GPS signals for real-time delay prediction and exception classification workflows.",
          "Developed hybrid prediction models combining gradient boosting and time-series methods, improving early delay detection accuracy by 14% across high-variability shipment lanes with diverse transit patterns.",
          "Engineered feature sets using historical transit data, dwell time distributions, and route deviation signals stored in S3, enabling consistent model performance across multi-region logistics networks.",
          "Deployed inference services using FastAPI with Docker containers on EC2, supporting high-throughput API requests and maintaining average response latency under 120 ms during peak shipment cycles.",
          "Established model lifecycle tracking using MLflow, monitoring prediction drift and retraining triggers based on distribution shifts in transit durations across seasonal and route-level variations.",
          "Integrated prediction outputs into customer-facing dashboards and internal tools, contributing to a 12% increase in proactive exception resolution rates across enterprise logistics operations.",
        ],
        skills: ["PySpark", "Databricks", "Kafka", "FastAPI", "Docker", "MLflow", "AWS S3", "AWS EC2"],
      },
    ],
  },
  {
    company: "Meesho",
    location: "Bengaluru, India",
    locationType: "On-site",
    totalDuration: "1 yr 2 mos",
    href: "https://www.meesho.com",
    logo: "https://www.google.com/s2/favicons?domain=meesho.com&sz=256",
    roles: [
      {
        title: "AI/ML Engineer",
        type: "Full-time",
        dates: "Oct 2022 — Dec 2023",
        duration: "1 yr 2 mos",
        bullets: [
          "Built scalable ETL pipelines using PySpark and BigQuery to process high-volume transaction and catalog data, enabling consistent feature pipelines for seller ranking and catalog quality evaluation systems.",
          "Developed seller ranking models using LightGBM and Scikit-learn, incorporating fulfillment reliability, return behavior, and customer engagement signals to improve ordering prioritization across marketplace listings.",
          "Improved ranking precision, leading to a 9% increase in order conversion rates across targeted product categories during controlled deployment phases with business-aligned evaluation metrics.",
          "Implemented BERT-based NLP pipelines using PyTorch and Hugging Face Transformers to detect duplicate and low-quality product listings, improving catalog consistency across rapidly expanding seller inventories.",
          "Designed anomaly detection workflows using statistical thresholds and time-series modeling to identify abnormal return spikes, reducing avoidable reverse logistics costs by 11% in monitored categories.",
          "Deployed batch inference pipelines on Vertex AI with Kubernetes orchestration, enabling scalable scoring across millions of listings while maintaining stable execution within defined processing windows.",
          "Introduced controlled A/B testing experiments for ranking logic updates, validating model impact on user engagement and reducing ineffective model rollouts through structured evaluation pipelines.",
        ],
        skills: ["PySpark", "BigQuery", "LightGBM", "Scikit-learn", "PyTorch", "Hugging Face Transformers", "Vertex AI", "Kubernetes"],
      },
    ],
  },
  {
    company: "Udaan",
    location: "Remote, India",
    locationType: "Remote",
    totalDuration: "1 yr 3 mos",
    href: "https://www.udaan.com",
    logo: "https://www.google.com/s2/favicons?domain=udaan.com&sz=256",
    roles: [
      {
        title: "ML Engineer",
        type: "Full-time",
        dates: "Jul 2020 — Sep 2021",
        duration: "1 yr 3 mos",
        bullets: [
          "Built data pipelines using Azure Data Factory and SQL to consolidate order, inventory, and supplier data, ensuring reliable inputs for downstream demand forecasting across multiple product categories.",
          "Analyzed historical sales trends, seasonality patterns, and incomplete supplier data, designing features that handled sparse demand signals across long-tail SKUs and inconsistent inventory update cycles.",
          "Developed baseline forecasting models and evaluated performance across short-term horizons, reducing stockout occurrences by 8% in selected high-demand categories through improved demand estimation accuracy.",
          "Implemented batch prediction workflows on Azure Machine Learning to generate weekly forecasts, enabling planning teams to transition from manual spreadsheets to structured, system-driven inventory planning processes.",
          "Detected demand anomalies and supply disruptions using statistical monitoring techniques, contributing to a 6% improvement in inventory turnover across pilot categories by enabling earlier operational interventions.",
        ],
        skills: ["Azure Data Factory", "SQL", "Azure Machine Learning", "Forecasting", "Anomaly Detection"],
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
    name: "PitchFlow AI — Contract Analysis Platform",
    kind: "GenAI App",
    year: "2026",
    summary:
      "Full-stack AI platform that analyzes vendor contracts and generates data-driven negotiation recommendations for business users — FastAPI backend, LangChain for document reasoning, Next.js for the review workflow. In active development.",
    stack: ["FastAPI", "LangChain", "Next.js", "Python", "TypeScript"],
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
    tagline: "RAG, NLP, and LLM work across projects and past roles.",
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
      "Graduate study in Computer Technology — coursework spanning machine learning, data systems, and applied software engineering, completed while working full-time as an AI/ML engineer in the U.S.",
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
  { value: "4", unit: "+", label: "Years in AI/ML", hint: "Logistics · e-commerce · supply chain" },
  { value: "3", label: "Companies", hint: "Udaan → Meesho → project44" },
  { value: "14", unit: "%↑", label: "Delay detection accuracy", hint: "Hybrid ML at project44" },
  { value: "9", unit: "%↑", label: "Order conversion", hint: "Seller ranking at Meesho" },
];

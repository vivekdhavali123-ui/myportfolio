export interface ProjectItem {
  id: string;
  client: string;
  domain: string;
  metric: string;
  title: string;
  description: string;
  tags: string[];
  visualTheme: 'lstm' | 'rag' | 'maintenance' | 'edi' | 'rfm' | 'logistics';
}

export interface ExperienceItem {
  id: string;
  period: string;
  company: string;
  role: string;
  bullets: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
}

export const portfolioData = {
  profile: {
    firstName: 'Vivekanand',
    shortName: 'Vivek',
    lastName: 'Dhavali',
    fullName: 'Vivekanand Dhavali',
    role: 'Data Scientist — AI/ML',
    location: 'Bengaluru, India',
    email: 'Vivekdhavali123@gmail.com',
    phone: '+91 9731297187',
    linkedinUrl: 'https://www.linkedin.com/in/vivek-dhavali',
    linkedinHandle: 'linkedin.com/in/vivek-dhavali',
    availability: 'Open to senior AI/ML and Data Science roles',
  },
  about: {
    eyebrow: '01 · Professional Summary & Education',
    title: 'Production AI.',
    subtitle: 'Cloud experience on Azure and Databricks across hospitality, manufacturing, and supply chain.',
    paragraphs: [
      'Data Scientist with 6+ years in analytics and applied machine learning (Python, R, SQL). Built an LSTM forecasting pipeline for hotel occupancy and pricing across Europe and Asia-Pacific (~40% less manual effort), a 91%-precision predictive-maintenance model, and an Isolation Forest anomaly pipeline across 20+ endpoints (~60% fewer manual checks).',
      'Hands-on with Generative AI: a RAG assistant, an LLM summarisation tool, and agentic AI workflows — pairing statistical modeling with verifiable, production-grade delivery.',
    ],
    education: {
      degree: 'Bachelor of Commerce',
      institution: 'Jain College of BBA, BCA and Commerce, Belgaum',
      year: '2018',
    },
    metrics: [
      { value: '6+', label: 'Years in analytics & applied ML (Python, R, SQL)' },
      { value: '91%', label: 'Predictive maintenance precision (up to 48h lead time)' },
      { value: '~60%', label: 'Fewer manual EDI checks across 20+ endpoints' },
      { value: '~40%', label: 'Less manual effort (~1 day/week saved via LSTM)' },
    ],
  },
  projects: [
    {
      id: 'lstm-pricing',
      client: 'Accor S.A. · Hospitality (via ITC Infotech)',
      domain: 'Deep learning · Time-series',
      metric: '~40% less effort',
      title: 'Dynamic Room Rate & Occupancy Forecasting (LSTM)',
      description:
        'LSTM pipeline forecasting occupancy and room pricing from booking history, seasonality, local events, and competitor pricing; validated with walk-forward cross-validation and delivered weekly.',
      tags: ['Python', 'LSTM', 'TensorFlow', 'Time-Series', 'Azure', 'Databricks', 'Power BI'],
      visualTheme: 'lstm',
    },
    {
      id: 'rag-revenue',
      client: 'Accor S.A. · Hospitality (via ITC Infotech)',
      domain: 'Generative AI · RAG',
      metric: 'Plain English SQL',
      title: 'AI Revenue Insights Assistant (RAG)',
      description:
        'Booking and pricing data embedded in a vector store, retrieved by semantic search and passed to the LLM via LangChain (LCEL); prompt engineering and context management keep answers grounded.',
      tags: ['Python', 'LLM', 'RAG', 'LangChain', 'Embeddings', 'Vector Search', 'OpenAI API', 'SQL'],
      visualTheme: 'rag',
    },
    {
      id: 'agentic-reporting',
      client: 'Accor S.A. · Hospitality (via ITC Infotech)',
      domain: 'Agentic AI · Automation',
      metric: 'Weekly cycle pilot',
      title: 'Agentic Reporting Workflow (Multi-Agent Pilot)',
      description:
        'Agentic pilot using tool calling to chain data pulls, validation, and report generation for the weekly cycle, cutting cross-team hand-offs.',
      tags: ['Python', 'Agentic AI', 'Multi-Agent Systems', 'Tool Calling', 'LLM', 'Power BI'],
      visualTheme: 'rag',
    },
    {
      id: 'loyalty-rfm',
      client: 'Accor S.A. · Hospitality (via ITC Infotech)',
      domain: 'Unsupervised ML · CRM',
      metric: '5,000+ properties',
      title: 'Guest Loyalty Segmentation & Personalisation Engine',
      description:
        'Clustered Accor ALL members (K-Means + RFM, with cluster validation) across 5,000+ properties into high-value, at-risk, and dormant cohorts; used by the CRM team via Power BI.',
      tags: ['Python', 'K-Means', 'RFM Analysis', 'scikit-learn', 'SQL', 'Power BI'],
      visualTheme: 'rfm',
    },
    {
      id: 'predictive-maint',
      client: 'Bosch Global Software · Manufacturing & Supply Chain',
      domain: 'Supervised ML · Telemetry',
      metric: '91% precision',
      title: 'Predictive Maintenance Model for Manufacturing Equipment',
      description:
        'Random Forest and Gradient Boosting on multivariate sensor telemetry, with rolling-window features, tuning, and cross-validation achieving 91% precision up to 48 hours ahead.',
      tags: ['Python', 'Random Forest', 'Gradient Boosting', 'Time-Series', 'Feature Engineering', 'Pandas', 'SQL'],
      visualTheme: 'maintenance',
    },
    {
      id: 'edi-anomaly',
      client: 'Bosch Global Software · Manufacturing & Supply Chain',
      domain: 'Anomaly detection · Governance',
      metric: '~60% fewer checks',
      title: 'EDI Data Quality & Anomaly Detection Pipeline',
      description:
        'Isolation Forest, rule-based checks, and XSD validation across 20+ EDI endpoints to catch malformed records, duplicates, and schema mismatches before downstream systems.',
      tags: ['Python', 'Isolation Forest', 'Anomaly Detection', 'scikit-learn', 'XSD Validation', 'SQL'],
      visualTheme: 'edi',
    },
    {
      id: 'llm-anomaly-poc',
      client: 'Bosch Global Software · Manufacturing & Supply Chain',
      domain: 'Generative AI · NLP',
      metric: 'JSON to summary',
      title: 'LLM Anomaly Summarisation Tool (POC)',
      description:
        'LLM tool turning flagged anomaly records (structured JSON) into plain-language summaries for stakeholders.',
      tags: ['Python', 'LLM', 'NLP', 'Prompt Engineering', 'REST APIs', 'JSON'],
      visualTheme: 'rag',
    },
    {
      id: 'agentic-triage',
      client: 'Bosch Global Software · Manufacturing & Supply Chain',
      domain: 'Agentic AI · Operations',
      metric: 'Auto-routed triage',
      title: 'Agentic AI Exception Triage',
      description:
        'Agentic approach auto-routing flagged EDI exceptions to the right team, replacing manual morning sorting.',
      tags: ['Python', 'Agentic AI', 'LLM', 'Tool Calling', 'Isolation Forest'],
      visualTheme: 'edi',
    },
    {
      id: 'shipment-delay',
      client: 'Hewlett Packard Enterprise · Supply Chain & Logistics',
      domain: 'Predictive ML · Logistics',
      metric: 'Delay drivers',
      title: 'Shipment Delay Prediction Model',
      description:
        'Logistic Regression and Random Forest classifiers flagging shipments at risk of delay from carrier, region, product category, and lead-time features; cross-validated with feature-importance analysis.',
      tags: ['Python', 'scikit-learn', 'Random Forest', 'Logistic Regression', 'Feature Engineering', 'Pandas', 'SQL'],
      visualTheme: 'logistics',
    },
    {
      id: 'logistics-eda',
      client: 'Hewlett Packard Enterprise · Supply Chain & Logistics',
      domain: 'Analytics · Root Cause',
      metric: 'Automated tracking',
      title: 'Logistics Delay Analysis & Root Cause Detection',
      description:
        'Rebuilt Excel-based shipment and order tracking in Python (cleaning, aggregating, trending), surfacing the carriers, regions, and product categories driving recurring delays.',
      tags: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'EDA'],
      visualTheme: 'logistics',
    },
  ] satisfies ProjectItem[],
  marqueeSkills: [
    'Python',
    'TensorFlow',
    'LSTM',
    'LangChain',
    'LCEL',
    'RAG',
    'Agentic AI',
    'Multi-Agent Systems',
    'OpenAI API',
    'Gemini API',
    'PySpark',
    'BigQuery',
    'Databricks',
    'Azure',
    'SQL',
    'XGBoost',
    'Random Forest',
    'Isolation Forest',
    'Power BI',
    'scikit-learn',
  ],
  skillGroups: [
    {
      id: 'nlp-genai',
      title: 'NLP & Generative AI',
      items: [
        'Generative AI',
        'Large Language Models (LLMs)',
        'RAG',
        'Agentic AI & Multi-Agent Systems',
        'LangChain & LCEL',
        'Prompt Engineering & Tool Calling',
        'Context Management & Embeddings',
        'OpenAI API & Gemini API',
      ],
    },
    {
      id: 'ml-dl',
      title: 'Machine Learning & Deep Learning',
      items: [
        'Statistical Analysis & Hypothesis Testing',
        'Regression & Classification',
        'Clustering & K-Means',
        'Random Forest & XGBoost',
        'Time-Series Forecasting & LSTM',
        'Neural Networks & TensorFlow',
        'Cross-Validation & Hyperparameter Tuning',
        'Natural Language Processing (NLP)',
      ],
    },
    {
      id: 'languages-data',
      title: 'Languages & Data Engineering',
      items: [
        'Python (Pandas, NumPy, scikit-learn)',
        'R',
        'SQL & BigQuery',
        'PySpark',
        'EDA & Data Preprocessing',
        'ETL Pipelines & Data Transformation',
        'Data Quality & Data Validation',
        'REST APIs & JSON',
      ],
    },
    {
      id: 'cloud-bi',
      title: 'Cloud, Platforms & BI',
      items: ['Azure', 'Databricks', 'Power BI', 'Excel', 'Matplotlib', 'Seaborn'],
    },
    {
      id: 'engineering',
      title: 'Engineering Practices',
      items: [
        'Git',
        'Visual Studio',
        'Agile / Scrum',
        'Model & delivery documentation',
        'Cross-functional stakeholder management',
      ],
    },
    {
      id: 'business',
      title: 'Business & Analytical Skills',
      items: [
        'Problem-Solving',
        'Root Cause Analysis',
        'Business Requirements Analysis',
        'Stakeholder Collaboration',
        'Data-Driven Decision-Making',
      ],
    },
  ] satisfies SkillGroup[],
  experience: [
    {
      id: 'itc-accor',
      period: 'Jul 2024 – Present',
      company: 'ITC Infotech (Client: Accor S.A.)',
      role: 'Associate IT Consultant',
      bullets: [
        'Built and maintain in production an LSTM (TensorFlow) pipeline forecasting hotel occupancy and room pricing across Europe and Asia-Pacific; automated the weekly report, saving ~1 day per week (~40% effort reduction).',
        'Built a RAG assistant (LLMs + vector search) so revenue managers can query booking and pricing data in plain English, reducing ad-hoc requests to the analytics team.',
        'Piloted an agentic AI workflow chaining data pulls, validation and report generation, cutting cross-team hand-offs.',
        'Built a K-Means + RFM segmentation model across 5,000+ properties and delivered it in Power BI, improving retention-campaign targeting.',
      ],
    },
    {
      id: 'alice-blue',
      period: 'Nov 2023 – Jul 2024',
      company: 'Alice Blue',
      role: 'SEO Analyst (Freelance)',
      bullets: [
        'Rebuilt content strategy around keyword-research data, growing organic traffic by 110%.',
        "Ran keyword research and competitor tracking across 100+ articles (SEMrush, Moz); 50+ reached Google's top-10.",
        'Built a lightweight pipeline to track partner-link performance, replacing a manual weekly spreadsheet process.',
      ],
    },
    {
      id: 'bosch',
      period: 'Mar 2022 – Oct 2023',
      company: 'Bosch Global Software (via Klaus IT Solutions), Bengaluru',
      role: 'Project Coordinator — Data Science',
      bullets: [
        'Built a predictive-maintenance classifier (Random Forest, Gradient Boosting) on sensor time-series: 91% precision, flagging failures up to 48 hours ahead.',
        'Built an Isolation Forest + rule-based anomaly pipeline with XSD validation across 20+ EDI endpoints, cutting manual data-quality checks by ~60%.',
        'Built a proof-of-concept LLM tool summarising anomaly records in plain language, and piloted agentic triage to auto-route exceptions to the right team.',
      ],
    },
    {
      id: 'hpe',
      period: 'Mar 2019 – Dec 2021',
      company: 'Hewlett Packard Enterprise (via Bhilwara Technology), Bengaluru',
      role: 'Project Coordinator — Data Analyst',
      bullets: [
        'Rebuilt Excel-based shipment and order tracking in Python (Pandas, NumPy) and automated weekly trend calculations.',
        'Identified delay patterns by carrier, region and product category that manual review had missed, and built Matplotlib/Seaborn visuals of escalation drivers for leadership.',
      ],
    },
  ] satisfies ExperienceItem[],
  testimonials: [
    {
      id: 't1',
      quote:
        '[Placeholder] Automating weekly occupancy and pricing forecasts across Europe and Asia-Pacific reclaimed roughly a full day every week for commercial decision-making.',
      author: 'Hospitality Revenue Leadership',
      role: 'Accor S.A. Engagement (Placeholder)',
    },
    {
      id: 't2',
      quote:
        '[Placeholder] Flagging equipment failure patterns with 91% precision up to 48 hours ahead gave maintenance teams actionable lead time instead of reactive downtime.',
      author: 'Manufacturing Operations Stakeholder',
      role: 'Bosch Global Software Engagement (Placeholder)',
    },
    {
      id: 't3',
      quote:
        '[Placeholder] Pairing Isolation Forest with XSD schema checks across 20+ EDI endpoints reduced manual data-quality inspections by ~60% with plain-language exception summaries.',
      author: 'Supply Chain & EDI Stakeholder',
      role: 'Enterprise Data Quality Engagement (Placeholder)',
    },
  ] satisfies TestimonialItem[],
} as const;

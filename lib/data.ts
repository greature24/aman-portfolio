export const resumeData = {
    basics: {
      name: "Aman Gupta",
      title: "Data Engineer",
      summary: "Data Engineer with 3.5+ years of experience building reliable ETL pipelines using Google Dataflow and Python. Reduced pipeline runtime and cost by 60%, improved processing efficiency by 25%, automated infrastructure to cut manual effort by 50%. Delivered production-grade GCP data systems powering high-volume analytics.",
      location: "Pune, Maharashtra / Delhi, India",
      email: "greature24@gmail.com",
      phone: "",
      links: ["www.linkedin.com/in/amandataengineer"]
    },
    skills: {
      "Data Engineering": ["ETL", "Data Accuracy", "Data Quality", "Data Analysis"],
      "Programming Language": ["Python", "SQL"],
      "Tools":["Terraform", "Docker", "Apache Airflow", "AWS", "Azure", "Big Data"],
      "Cloud":["Google Cloud Platform (GCP)", "Google Dataflow", "Google Composer", "Cloud Run", "Pubsub", "Cloud Storage", "Bigtable"],
      "Machine Learning":["TensorFlow", "Natural Language Processing (NLP)", "Gen AI", "Vertex AI"]
    },
    experience:[
      {
        company: "Deutsche Bank",
        role: "Data Engineer",
        dates: "Jul 2022 - Present",
        location: "Pune, Maharashtra",
        bullets:[
          "Reduced data pipeline runtime and infrastructure cost by 60% by designing and optimizing high-throughput Apache Beam pipelines on Dataflow, leveraging performance benchmarking and worker-level tuning.",
          "Improved data processing efficiency by 25% by building scalable Python and BigQuery pipelines handling millions of records per run for high-volume workloads.",
          "Automated infrastructure provisioning using Terraform, cutting manual deployment effort by 50% and reducing configuration-related production issues.",
          "Engineered GenAI workflows on Vertex AI, integrating foundation models with custom datasets and BigQuery pipelines to automate insight generation and reduce manual analysis effort by 40%.",
          "Developed internal web applications using React and TypeScript, reducing business query resolution time by 30% and improving user adoption.",
          "Implemented monitoring and alerting with Google Cloud Monitoring, increasing system observability by 40% and proactively reducing pipeline failure response time."
        ]
      },
      {
        company: "Gaana",
        role: "Data Analyst Intern",
        dates: "Feb 2022 - May 2022",
        location: "Noida",
        bullets:[
          "Led end-to-end customer service analytics across 100K+ customer interaction records, translating raw multi-source data into actionable insights that improved key service KPIs by 15%.",
          "Automated BigQuery data pipelines using Python, eliminating manual reporting workflows and reducing reporting effort by 30%, saving 10+ hours per week.",
          "Built interactive dashboards in Google Data Studio tracking 20+ business metrics, increasing real-time data visibility and enabling faster decision-making across 3+ stakeholder teams.",
          "Identified behavioral patterns and correlations in large-scale datasets (1M+ rows), driving process optimizations that improved operational efficiency by 18%."
        ]
      }
    ],
    projects:[
      {
        title: "Enterprise RAG System",
        dates: "Dec 2025 - Present",
        bullets:[
          "Designed and architected a scalable GenAI knowledge platform ingesting data from Confluence, GitHub, and 5+ enterprise repositories into GCP, enabling semantic search across 75K+ documents and reducing information retrieval time by 65%.",
          "Built distributed Apache Beam (Dataflow) pipelines processing 2M+ records/day, implementing API-based extraction, normalization, and incremental sync that reduced full reprocessing by 72% and improved ingestion throughput by 40%.",
          "Implemented embedding generation via Vertex AI for 3M+ document chunks and deployed BigQuery vector indexing achieving <800ms retrieval latency across millions of embeddings with metadata-aware filtering.",
          "Integrated Gemini LLM with context-constrained prompting and top-5 retrieval, reducing hallucination rate by 35% and lowering token consumption by 30%, cutting overall inference cost by 28%.",
          "Designed monitoring, version tracking, and chunk-level partial re-indexing mechanisms, improving data freshness SLA adherence to 99.5% and reducing re-indexing time by 60%."
        ]
      },
      {
        title: "Global Banking Transaction Processing Platform",
        dates: "Nov 2024 - Present",
        bullets:[
          "Led the architecture and implementation of a distributed GCP data platform processing 5M+ global transactions daily, supporting 12+ downstream consumer books with SLA adherence of 99.9%.",
          "Designed an event-driven architecture using GKE extraction services and Pub/Sub notifications to orchestrate 30+ daily Dataflow batch jobs, reducing orchestration latency by 45% and eliminating tight coupling between services.",
          "Built and optimized Apache Beam (Dataflow) pipelines performing joins across 1TB+ daily datasets, implementing early-stage filtering that reduced shuffle volume by 38% and improved throughput by 42%.",
          "Established CI/CD pipelines and provisioned infrastructure from scratch using Terraform, enabling 100% automated deployments, reducing release time by 50%, and cutting environment-related failures by 60%.",
          "Performed advanced Dataflow performance tuning (worker sizing, autoscaling parameters, parallelism tuning, skew mitigation), reducing pipeline execution time by 55% and lowering compute cost by 35% while maintaining strict SLA compliance."
        ]
      }
    ],
    certifications:[
      {
        title: "Google Cloud Programming",
        dates: "Nov 2020 - Present",
        description: "Completed hands-on training in Google Cloud, building and deploying cloud-native applications with a focus on scalable architecture and managed services."
      },
      {
        title: "Machine Learning A-Z™: Hands-On Python & R In Data Science",
        dates: "Apr 2020 - Present",
        description: "Gained practical experience in end-to-end machine learning workflows, including data preprocessing, model building, evaluation, and optimization using Python."
      }
    ],
    education:[
      {
        degree: "B.Tech in Computer Science",
        institution: "Delhi Technological University",
        score: "CGPA: 8.63",
        dates: "Aug 2018 - May 2022"
      },
      {
        degree: "Science (Class 12th)",
        institution: "D.A.V. Sn. Sec. School",
        score: "93.8%",
        dates: "Mar 2017 - Mar 2018"
      }
    ],
    achievements:[
      "Volunteered with NSS-DTU, contributing to environmental sustainability initiatives through tree plantation drives and mentoring rural students to strengthen foundational education.",
      "Secured 2nd Rank nationally in a Deutsche Bank AI Hackathon, designing and presenting an AI-based solution that demonstrated strong problem-solving, model design, and rapid prototyping skills."
    ]
  };
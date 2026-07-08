export type EducationEntry = {
  degree: string;
  institution: string;
  period: string;
};

export const profile = {
  name: "Praveen Kullu",
  initials: "PK",
  title: "Data Engineer | Kafka, Spark, Airflow & AWS | Real-time Pipelines & Distributed Systems | MS CS @ LTU",
  summary:
    "Data Engineer with 3+ years building high-throughput real-time data ingestion pipelines and distributed systems at scale. Proficient in Apache Spark, Kafka, and cloud data platforms (AWS, Azure, Databricks). Currently pursuing MS in Computer Science specializing in Big Data and Distributed Computing. Expert in designing event-driven architectures, schema validation, and optimizing cloud infrastructure—reducing operational costs by 40% through strategic migration and monitoring.",
  location: "Southfield, MI, USA 48034",
  emails: ["pkullu@ltu.edu", "praveen.kullu.79@gmail.com"],
  phone: "+1 (248) 469-3412",
  linkedin: "https://www.linkedin.com/in/praveenkullu/",
  github: "https://github.com/praveenkullu",
  education: [
    {
      degree: "MS in Computer Science",
      institution: "Lawrence Technological University, Southfield, MI",
      period: "Current — 12/2026",
    },
    {
      degree: "B.Tech in Electronics",
      institution:
        "Hyderabad Institute of Technology and Management, Hyderabad, India",
      period: "07/2017 – 09/2021",
    },
  ] satisfies EducationEntry[],
  coursework: [
    "Database Systems",
    "Theory of Computation",
    "Algorithm Design & Analysis",
    "Distributed Computing",
    "Machine Learning",
    "ML & Microservices in Cloud",
  ],
};

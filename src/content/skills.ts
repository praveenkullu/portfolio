export type SkillGroup = {
  category: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    category: "Big Data & Streaming",
    items: ["Apache Spark", "Kafka", "Apache Flink", "PyFlink", "Hadoop", "Hive", "Airflow", "Databricks", "Event-driven Architecture", "Real-time Pipelines"],
  },
  {
    category: "Languages & Databases",
    items: [
      "Python",
      "Java",
      "Go",
      "C++",
      "C#",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "DynamoDB",
      "SQLite",
    ],
  },
  {
    category: "Cloud & Infrastructure",
    items: ["AWS", "AWS IoT Core", "AWS Lambda", "Azure", "Databricks", "Docker", "Kubernetes", "Ansible", "CI/CD", "Jenkins"],
  },
  {
    category: "Frameworks & Tools",
    items: ["React", "Angular", "FastAPI", "MQTT", "RabbitMQ", "EMQX", "Linux", "API Development"],
  },
  {
    category: "Dev Tools",
    items: ["Git", "GitHub", "Jira", "Confluence", "Visual Studio", "Docker"],
  },
  {
    category: "Certifications",
    items: ["Udemy — Big Data Engineering Bootcamp with GCP and Azure Cloud"],
  },
];

export type SkillGroup = {
  category: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    category: "Languages",
    items: [
      "Java",
      "Python",
      "C#",
      "C++",
      "JavaScript",
      "TypeScript",
      "HTML5",
      "CSS3",
      "PostgreSQL",
      "Go",
      "Kotlin",
      "Shell",
    ],
  },
  {
    category: "Frameworks & Tech",
    items: ["Angular", "React", "Linux", "API Development", "Hadoop", "Apache Spark", "Hive", "Kafka", "Airflow", "Databricks"],
  },
  {
    category: "Cloud / DevOps",
    items: ["AWS", "Azure", "Azure Insight", "Kubernetes", "CI/CD", "Ansible", "Docker"],
  },
  {
    category: "Dev Tools",
    items: ["Git", "Jira", "Visual Studio", "Confluence"],
  },
  {
    category: "Certifications",
    items: ["Udemy — Big Data Engineering Bootcamp with GCP and Azure Cloud"],
  },
];

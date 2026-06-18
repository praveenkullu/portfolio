export type EducationEntry = {
  degree: string;
  institution: string;
  period: string;
};

export const profile = {
  name: "Praveen Kullu",
  initials: "PK",
  title: "Aspiring Software / Cloud Engineer",
  summary:
    "Aspiring Engineer with a strong foundation in Computer Science, currently pursuing an MS from Lawrence Technological University. Experienced in cross-functional collaboration, data-driven solutions, system performance optimisation, real-time data monitoring, API development, cloud integration, and IoT technologies.",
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

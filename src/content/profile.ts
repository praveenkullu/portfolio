export type EducationEntry = {
  degree: string;
  institution: string;
  period: string;
};

export const profile = {
  name: "Praveen Kullu",
  initials: "PK",
  title: "Software Engineer | Go, Python, AWS & Kubernetes | Cloud-Native & Distributed Systems | MS CS @ LTU",
  summary:
    "Software engineer with hands-on embedded systems, cloud, and backend development experience, currently pursuing an MS in Computer Science at Lawrence Technological University. Skilled in C/C++ and Python across embedded and Linux-based platforms, with a track record of building APIs, backend services, and CI/CD automation that bridge hardware and software systems. Eager to contribute to Valeo's Software-Defined Vehicle initiatives through hands-on systems engineering and AI-enhanced automation.",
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

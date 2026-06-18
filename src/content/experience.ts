export type Job = {
  company: string;
  role: string;
  start: string;
  end: string;
  bullets: string[];
};

export const experience: Job[] = [
  {
    company: "Firewires OneIot Pvt Ltd",
    role: "Software Engineer",
    start: "03/2021",
    end: "07/2024",
    bullets: [
      "Integrated client embedded solutions into cloud platform, reducing cloud operation costs by up to 40%.",
      "Built IoT network throughput testing tools, accelerating firmware development and testing by 20%.",
      "Created APIs and backend solutions for data communication, system performance optimisation, and client workflow automation.",
      "Collaborated with cross-functional teams on requirements gathering and feature definition.",
      "Conducted code reviews for standards adherence.",
    ],
  },
];

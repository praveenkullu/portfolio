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
      "Migrated embedded device telemetry pipeline from a legacy on-prem backend to AWS IoT Core, Lambda, and DynamoDB, with CloudWatch-based monitoring and alerting cut cloud operating costs by up to 40% while improving fleet-wide observability.",
      "Built Go-based network simulation and throughput-testing tools, using goroutines to emulate concurrent device connections under varying network conditions, accelerated firmware development and test cycles by 20%.",
      "Designed and implemented event-driven backend services on a self-hosted EMQX (MQTT) broker and RabbitMQ to handle real-time telemetry ingestion and command routing across a fleet of hundreds of IoT devices, exposing REST APIs for client workflow automation.",
      "Partnered with firmware, product, and QA teams to gather requirements and define features for client-facing IoT integrations.",
      "Led code reviews enforcing coding standards and architectural consistency across the backend team.",
    ],
  },
];

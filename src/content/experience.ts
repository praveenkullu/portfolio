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
      "Architected and migrated cloud-native real-time data ingestion pipeline from legacy on-premises backend to AWS IoT Core, Lambda, and DynamoDB; implemented comprehensive CloudWatch monitoring, metrics collection, and alerting to optimize stream processing performance, reducing cloud operational costs by 40% while dramatically improving fleet-wide observability and data quality.",
      "Designed high-throughput, event-driven streaming architecture utilizing self-hosted EMQX (MQTT) broker and RabbitMQ to ingest, process, and route real-time time-series telemetry data across distributed endpoints, handling concurrent connections from hundreds of IoT devices with sub-second latency guarantees.",
      "Engineered Go-based network simulation and data-throughput testing frameworks leveraging goroutines to emulate thousands of concurrent, high-volume data streams under varying network conditions; accelerated infrastructure reliability testing and firmware development cycles by 20% through automated stress testing.",
      "Exposed scalable REST APIs for pipeline orchestration and workflow automation; collaborated cross-functionally with firmware, product, and QA teams to define technical specifications for massive-scale enterprise IoT data integrations and real-time monitoring requirements.",
      "Led technical code reviews across backend engineering team enforcing rigid architectural consistency, schema validation standards, and optimal data-modeling practices for distributed systems.",
    ],
  },
];

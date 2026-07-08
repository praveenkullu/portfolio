export type BlogPost = {
  title: string;
  description: string;
  url: string;
  category: "technical" | "personal";
  starred: boolean;
  date: string;
};

export const blogs: BlogPost[] = [
  {
    title: "Building Real-Time Data Pipelines with Kafka and Spark",
    description:
      "Deep dive into designing high-throughput event streaming architectures using Apache Kafka and Spark for real-time analytics and data processing.",
    url: "https://example.com/kafka-spark-pipelines",
    category: "technical",
    starred: true,
    date: "2026-06-15",
  },
  {
    title: "Optimizing Cloud Costs: AWS IoT to Serverless Migration",
    description:
      "How migrating from on-premises IoT backends to AWS serverless reduced operational costs by 40% while improving observability and reliability.",
    url: "https://example.com/aws-cost-optimization",
    category: "technical",
    starred: true,
    date: "2026-05-20",
  },
  {
    title: "Lessons from Building Distributed Systems at Scale",
    description:
      "Reflections on designing fault-tolerant, event-driven architectures that handle thousands of concurrent connections and terabytes of data.",
    url: "https://example.com/distributed-systems-lessons",
    category: "technical",
    starred: true,
    date: "2026-04-10",
  },
  {
    title: "My Journey into Big Data Engineering",
    description:
      "From embedded systems to cloud platforms: why I switched careers and what I learned pursuing an MS in Computer Science specializing in Big Data.",
    url: "https://example.com/journey-big-data",
    category: "personal",
    starred: true,
    date: "2026-03-05",
  },
  {
    title: "Stream Processing Patterns and Best Practices",
    description:
      "A practical guide to windowing, stateful processing, and exactly-once semantics in systems like Flink, Kafka Streams, and Spark Structured Streaming.",
    url: "https://example.com/stream-processing-patterns",
    category: "technical",
    starred: false,
    date: "2026-02-18",
  },
  {
    title: "Why I Love Working on Data Infrastructure",
    description:
      "Exploring the satisfaction of building systems that empower data scientists and analysts to derive insights at massive scale.",
    url: "https://example.com/love-data-infra",
    category: "personal",
    starred: false,
    date: "2026-01-25",
  },
];

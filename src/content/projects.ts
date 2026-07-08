export type Project = {
  name: string;
  description: string;
  tech: string[];
  repo: string;
};

export const projects: Project[] = [
  {
    name: "ecom-demo",
    description:
      "Designed and deployed a distributed, cloud-native microservices architecture, demonstrating system design and architecture decision-making at scale.",
    tech: ["Go", "Microservices", "Cloud-native"],
    repo: "https://github.com/praveenkullu/ecom-demo",
  },
  {
    name: "plot_oracle",
    description:
      "Co-designed a blockchain-based truth verification protocol on Base L2, implementing 13 production Solidity smart contracts (bond escrow, oracle routing, voting, governance, treasury) validated by 138 Foundry tests, with an optimistic challenge-window dispute mechanism and RBAC across 12+ on-chain roles.",
    tech: ["Solidity", "Go", "Python", "TypeScript","Base L2", "Foundry", "FastAPI", "Ponder", "Arweave", "USDC Bonds"],
    repo: "https://github.com/praveenkullu/plot_oracle",
  },
  {
    name: "project_RTB_collab",
    description:
      "Production-grade stream processing pipeline for CTR prediction and ad fraud detection, handling high-throughput bid event streams via Kafka + PyFlink windowed feature extraction. Implemented 3-layer fraud detection ensemble, deterministic rules engine, Isolation Forest anomaly detection, supervised LightGBM classifier.",
    tech: [
      "Python",
      "Kafka",
      "Flink",
      "Redis",
      "XGBoost",
      "LightGBM",
      "FastAPI",
      "PostgreSQL",
      "Docker",
    ],
    repo: "https://github.com/praveenkullu/project_RTB_collab",
  },
  {
    name: "buckwheat",
    description:
      "A modern Android budget management app built with Kotlin and Jetpack Compose.",
    tech: ["Kotlin", "Jetpack Compose", "Android"],
    repo: "https://github.com/praveenkullu/buckwheat",
  },
  {
    name: "Plant AutoBot (esp-aws-iot)",
    description:
      "Designed and built an embedded monitoring system that captures real-time sensor telemetry (temperature/humidity via DHT22) and triggers alerts. Engineered the firmware-to-cloud telemetry pipeline end-to-end, from sensor wiring through MQTT publishing to persistent logging.",
    tech: ["ESP32", "C", "DHT22", "MQTT", "SQLite", "AWS IoT", "Telegram API"],
    repo: "https://github.com/praveenkullu/esp-aws-iot",
  },
  {
    name: "awsNativeNewsClassifier",
    description:
      "Built serverless NLP pipeline integrating AWS Comprehend for article classification; deployed auto-scaling inference via API Gateway + Lambda with S3-backed data ingestion",
    tech: ["Python", "AWS Lambda", "S3", "Comprehend", "API Gateway"],
    repo: "https://github.com/praveenkullu/awsNativeNewsClassifier",
  },
];

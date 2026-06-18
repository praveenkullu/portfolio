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
      "Cloud-native e-commerce demo built as 10 independent microservices, showcasing distributed systems architecture.",
    tech: ["Go", "Microservices", "Cloud-native"],
    repo: "https://github.com/praveenkullu/ecom-demo",
  },
  {
    name: "plot_oracle",
    description:
      "A decentralised information verification and knowledge marketplace exploring Web3 patterns.",
    tech: ["Go", "Web3", "Decentralised Systems"],
    repo: "https://github.com/praveenkullu/plot_oracle",
  },
  {
    name: "project_RTB_collab",
    description:
      "Real-time bidding stream processing pipeline with CTR prediction and a 3-layer ad fraud detection ensemble (rules + Isolation Forest + LightGBM), observability via Prometheus/Grafana.",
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
      "Hydroponic farm monitoring bot with real-time alerts and telemetry logging, integrating embedded sensors with AWS IoT.",
    tech: ["ESP32", "C", "DHT22", "MQTT", "SQLite", "AWS IoT", "Telegram API"],
    repo: "https://github.com/praveenkullu/esp-aws-iot",
  },
  {
    name: "awsNativeNewsClassifier",
    description:
      "NLP-based news classifier built on AWS-native cloud services for text classification at scale.",
    tech: ["Python", "AWS", "NLP"],
    repo: "https://github.com/praveenkullu/awsNativeNewsClassifier",
  },
];

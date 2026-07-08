export type Project = {
  name: string;
  description: string;
  tech: string[];
  repo: string;
};

export const projects: Project[] = [
  {
    name: "End-to-End CI/CD Pipeline with Jenkins, Ansible, Docker & Kubernetes",
    description:
      "Architected and deployed fully automated CI/CD infrastructure using Jenkins pipelines triggered on GitHub commits. Engineered Ansible playbooks for containerized build orchestration, Docker image registry management, and Kubernetes cluster deployments on Azure. Automated infrastructure provisioning and continuous delivery, reducing deployment cycles and ensuring infrastructure-as-code reproducibility.",
    tech: ["Jenkins", "Ansible", "Docker", "Kubernetes", "Azure", "GitHub", "CI/CD"],
    repo: "https://github.com/praveenkullu/jenkins-ansible-k8s-pipeline",
  },
  {
    name: "Real-time Streaming Data Pipeline (Kafka + PyFlink)",
    description:
      "Production-grade stream processing pipeline for CTR prediction and ad fraud detection, handling high-throughput bid event streams via Kafka + PyFlink windowed feature extraction. Implemented 3-layer fraud detection ensemble combining deterministic rules engine, Isolation Forest anomaly detection, and supervised LightGBM classifier for real-time inference.",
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
    name: "Plant AutoBot – IoT Data Ingestion & Telemetry Pipeline",
    description:
      "Designed and engineered end-to-end IoT data ingestion system monitoring hydroponic farm parameters (temperature, humidity, nutrient levels). Built firmware on ESP32 microcontroller with DHT22 sensors, MQTT broker for real-time telemetry streaming, and persistent SQLite storage for time-series data analysis. Integrated Telegram API for real-time alerts and notifications.",
    tech: ["ESP32", "C", "DHT22", "MQTT", "SQLite", "AWS IoT", "Telegram API", "IoT"],
    repo: "https://github.com/praveenkullu/esp-aws-iot",
  },
  {
    name: "AWS Cloud Migration – IoT Telemetry Pipeline",
    description:
      "Led cloud-native migration of legacy on-premises IoT backend to AWS, designing event-driven architecture using AWS IoT Core, Lambda, and DynamoDB. Implemented CloudWatch monitoring, metrics collection, and alerting for stream processing optimization. Reduced cloud operational costs by 40% through strategic architecture redesign and infrastructure optimization.",
    tech: ["AWS IoT Core", "Lambda", "DynamoDB", "CloudWatch", "Python", "Event-driven Architecture"],
    repo: "https://github.com/praveenkullu",
  },
  {
    name: "High-Throughput Network Simulation & Stress Testing Framework",
    description:
      "Developed Go-based network simulation and data-throughput testing frameworks leveraging goroutines to emulate thousands of concurrent, high-volume data streams. Validated infrastructure reliability under extreme load conditions and accelerated firmware development and test cycles by 20% through automated stress testing.",
    tech: ["Go", "Goroutines", "Network Testing", "Load Testing", "Docker"],
    repo: "https://github.com/praveenkullu",
  },
];

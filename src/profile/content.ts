export type ProfileContent = {
  name: string;
  title: string;
  positioning: string;
  status: string;
  location: string;
  email: string;
  linkedin: string;
  github: string;
  strengths: string[];
  stackGroups: Array<{ label: string; items: string[] }>;
  story: string;
  intro: string;
  hiringCta: string;
};

export const profileContent: ProfileContent = {
  name: "Kevin Hartmann",
  title: "Senior Full-Stack Engineer",
  positioning:
    "Leadership-minded builder of product software, complex workflows, and production systems.",
  status: "Open to senior full-stack and engineering leadership conversations.",
  location: "Longmont, Colorado",
  email: "kevinhartmann23@gmail.com",
  linkedin: "https://linkedin.com/in/kevin-hartmann",
  github: "https://github.com/kevinhartmann23",
  strengths: [
    "Technical leadership with end-to-end ownership",
    "Product-minded full-stack delivery",
    "Complex workflow and integration design",
    "Calm execution in production"
  ],
  stackGroups: [
    { label: "Frontend", items: ["TypeScript", "React", "Tailwind CSS", "Material UI"] },
    { label: "Backend", items: ["Node.js", "Express", "GraphQL", "REST", "gRPC"] },
    { label: "Workflows", items: ["PostgreSQL", "MongoDB", "NATS JetStream", "Temporal"] },
    { label: "Observability", items: ["OpenTelemetry", "Datadog", "Grafana", "Docker", "AWS"] }
  ],
  story:
    "Before software engineering, Kevin led high-pressure hospitality operations. That background still shows up in engineering leadership: clear communication, composure under load, and ownership through messy production realities.",
  intro:
    "I build product-facing software across frontend experience, backend services, data workflows, and production operations. My best work sits where user clarity depends on disciplined systems design behind the scenes.",
  hiringCta:
    "Open to senior full-stack roles with leadership scope, especially where complex systems still need a usable front door."
};

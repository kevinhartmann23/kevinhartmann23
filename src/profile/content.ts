export enum StackItemPriority { 
  HIGH = 1, 
  MEDIUM = 2, 
  LOW = 3, 
  OPTIONAL = 4 
}

export enum StackGroupLabel { 
  FRONTEND = "Frontend", 
  BACKEND_SECURITY = "Backend & Security", 
  DATA_ORCHESTRATION = "Data & Orchestration", 
  DEVOPS_CLOUD = "DevOps & Cloud", 
  TESTING_OBSERVABILITY = "Testing & Observability" 
}

export enum StackFlag { 
  BUILD = "build", 
  SHIP = "ship", 
  SCALE = "scale" 
}

// FIX: Using a typed Record instead of an enum mapping to another enum
export const StackGroupToFlag: Record<StackGroupLabel, StackFlag> = {
  [StackGroupLabel.FRONTEND]: StackFlag.BUILD,
  [StackGroupLabel.BACKEND_SECURITY]: StackFlag.BUILD,
  [StackGroupLabel.DATA_ORCHESTRATION]: StackFlag.SHIP,
  [StackGroupLabel.DEVOPS_CLOUD]: StackFlag.SHIP,
  [StackGroupLabel.TESTING_OBSERVABILITY]: StackFlag.SCALE,
};

export interface Location {
  city: string | null;
  state: string | null;
  country: string | null;
}

export interface JobLocation extends Location {
  type: "remote" | "hybrid" | "onsite";
}

export interface Status {
  current: {
    company: null | string;
    role: null | string;
    location: JobLocation | null;
  };
  desired: {
    roles: string[];
    locations: JobLocation[];
  };
  location: Location
}

export interface StackItem {
  name: string;
  priority: StackItemPriority;
}

export interface StackGroup {
  label: StackGroupLabel;
  items: StackItem[];
}

export const stackData: StackGroup[] = [
  { 
    label: StackGroupLabel.FRONTEND, 
    items: [
      { name: "TypeScript", priority: StackItemPriority.HIGH },
      { name: "React", priority: StackItemPriority.HIGH },
      { name: "Next.js", priority: StackItemPriority.HIGH },
      { name: "Vite", priority: StackItemPriority.MEDIUM },
      { name: "Material UI", priority: StackItemPriority.MEDIUM }
    ] 
  },
  { 
    label: StackGroupLabel.BACKEND_SECURITY, 
    items: [
      { name: "Node.js", priority: StackItemPriority.HIGH },
      { name: "Express", priority: StackItemPriority.HIGH },
      { name: "GraphQL", priority: StackItemPriority.HIGH },
      { name: "REST", priority: StackItemPriority.HIGH },
      { name: "gRPC", priority: StackItemPriority.MEDIUM },
      { name: "WebSockets", priority: StackItemPriority.MEDIUM },
      { name: "Webhooks", priority: StackItemPriority.MEDIUM },
      { name: "JWT", priority: StackItemPriority.HIGH },
      { name: "OAuth2", priority: StackItemPriority.HIGH }
    ] 
  },
  { 
    label: StackGroupLabel.DATA_ORCHESTRATION, 
    items: [
      { name: "PostgreSQL", priority: StackItemPriority.HIGH },
      { name: "MongoDB", priority: StackItemPriority.HIGH },
      { name: "NATS JetStream", priority: StackItemPriority.MEDIUM },
      { name: "Temporal", priority: StackItemPriority.MEDIUM }
    ] 
  },
  { 
    label: StackGroupLabel.DEVOPS_CLOUD, 
    items: [
      { name: "Docker", priority: StackItemPriority.HIGH },
      { name: "AWS", priority: StackItemPriority.MEDIUM },
      { name: "Azure", priority: StackItemPriority.HIGH },
      { name: "GCP", priority: StackItemPriority.MEDIUM },
      { name: "GitHub Actions", priority: StackItemPriority.MEDIUM }
    ] 
  },
  { 
    label: StackGroupLabel.TESTING_OBSERVABILITY, 
    items: [
      { name: "Jest", priority: StackItemPriority.HIGH },
      { name: "Vitest", priority: StackItemPriority.MEDIUM },
      { name: "Cypress", priority: StackItemPriority.MEDIUM },
      { name: "OpenTelemetry", priority: StackItemPriority.HIGH },
      { name: "Datadog", priority: StackItemPriority.HIGH },
      { name: "Grafana", priority: StackItemPriority.HIGH },
      { name: "Prometheus", priority: StackItemPriority.MEDIUM }
    ] 
  }
];


export type ProfileContent = {
  name: string;
  title: string;
  positioning: string;
  status: string;
  location: string;
  email: string;
  linkedin: string;
  strengths: string[];
  stackGroups: Array<{ label: StackGroupLabel; items: {name: string, priority: StackItemPriority }[] }>;
  story: string;
  intro: string;
  hiringCta: string | null;
};

function formatLocation(location: Location | null): string {
  if (!location) {
    return "Location unavailable";
  }

  const locality = [location.city, location.state].filter(
    (part): part is string => Boolean(part)
  );

  if (location.country === "United States" && locality.length > 0) {
    return locality.join(", ");
  }

  const parts = [...locality, location.country].filter(
    (part): part is string => Boolean(part)
  );

  return parts.join(", ");
}

function formatList(values: string[]): string {
  if (values.length === 0) {
    return "";
  }

  if (values.length === 1) {
    return values[0];
  }

  if (values.length === 2) {
    return `${values[0]} and ${values[1]}`;
  }

  return `${values.slice(0, -1).join(", ")}, and ${values.at(-1)}`;
}

function buildDesiredStatusMessage(status: Status): string {
  const roleList = formatList(status.desired.roles);
  const locationTypes = Array.from(
    new Set(status.desired.locations.map((location) => location.type))
  );
  const locationLabel = locationTypes.join("/");
  const anchorLocation = status.desired.locations.find(
    (location) =>
      location.type !== "remote" && Boolean(location.city || location.state)
  );
  const nearbyLabel = anchorLocation
    ? ` (near ${formatLocation(anchorLocation)})`
    : "";

  return `Open to ${roleList} roles in a ${locationLabel}${nearbyLabel} setting`;
}

function buildCurrentStatusMessage(status: Status): string | null {
  const { company, role, location } = status.current;

  if (!company || !role || !location) {
    return null;
  }

  return `${role} @ ${company} - ${formatLocation(location)}`;
}

const status: Status = {
  current: {
    company: "Mapped",
    role: "Senior Software Engineer",
    location: {
      type: "remote",
      city: "El Segundo",
      state: "CA",
      country: "United States"
    }
  },
  desired: {
    roles: ["Senior Software Engineer", "Engineering Lead"],
    locations: [
      {
        type: "remote",
        city: null,
        state: null,
        country: "United States"
      },
      {
        type: "hybrid",
        city: "Boulder",
        state: "CO",
        country: "United States"
      }
    ]
  },
  location: {
    city: "Longmont",
    state: "CO",
    country: "United States"
  }
};

const currentStatus = buildCurrentStatusMessage(status);
const desiredStatus = buildDesiredStatusMessage(status);

export const profileContent: ProfileContent = {
  name: "Kevin Hartmann",
  title: "Senior Full-Stack Engineer",
  positioning:
    "Leadership-minded builder of product software, complex workflows, and production systems.",
  status: currentStatus ?? desiredStatus,
  location: formatLocation(status.location),
  email: "kevinhartmann23@gmail.com",
  linkedin: "https://linkedin.com/in/kevin-hartmann",
  strengths: [
    "Technical leadership with end-to-end ownership",
    "Product-minded full-stack delivery",
    "Complex workflow and integration design",
    "Calm execution in production"
  ],
  stackGroups: stackData,
  story:
    "Before software engineering, Kevin led high-pressure hospitality operations. That background still shows up in engineering leadership: clear communication, composure under load, and ownership through messy production realities.",
  intro:
    "I build product-facing software across frontend experience, backend services, data workflows, and production operations. My best work sits where user clarity depends on disciplined systems design behind the scenes.",
  hiringCta: currentStatus ? null : desiredStatus
};

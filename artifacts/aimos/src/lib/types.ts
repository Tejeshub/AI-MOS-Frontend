export interface Workspace {
  id: string;
  name: string;
  role: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: string;
}

export interface Metric {
  label: string;
  value: string;
  delta: number;
  trend: "up" | "down" | "neutral";
}

export interface Lead {
  id: string;
  name: string;
  handle: string;
  platform: "linkedin" | "instagram" | "x" | "email";
  intent: "high" | "medium" | "low";
  source: string;
  timestamp: string;
  status: "new" | "contacted" | "qualified" | "converted" | "lost";
}

export interface Post {
  id: string;
  content: string;
  platform: "linkedin" | "instagram" | "x" | "email";
  status: "draft" | "scheduled" | "published";
  scheduledFor?: string;
  engagement?: number;
}

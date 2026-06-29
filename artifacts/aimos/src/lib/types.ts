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
  status: "draft" | "scheduled" | "published" | "approved" | "failed";
  scheduledFor?: string;
  engagement?: number;
}

export interface Competitor {
  id: string;
  name: string;
  domain: string;
  platforms: string[];
}

export interface LibraryAsset {
  id: string;
  name: string;
  type: "image" | "video" | "document" | "logo";
  size: string;
  date: string;
  tags: string[];
}

export interface Template {
  id: string;
  name: string;
  category: string;
  preview: string;
  content: string;
}

export interface NotificationItem {
  id: string;
  type: "lead" | "error" | "competitor" | "review" | "ai" | "mention" | "report" | "billing";
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
}

export interface Invoice {
  id: string;
  date: string;
  description: string;
  amount: string;
  status: string;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: "Admin" | "Editor" | "Viewer";
  lastActive: string;
}

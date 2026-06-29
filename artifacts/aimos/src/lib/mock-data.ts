import { Workspace, User, Metric, Lead, Post } from "./types";

export const currentUser: User = {
  id: "u-1",
  name: "Aiko Tanaka",
  email: "aiko@meridian.studio",
  avatar: "AT",
  role: "Founder",
};

export const currentWorkspace: Workspace = {
  id: "ws-1",
  name: "Meridian Studio",
  role: "Admin",
};

export const dashboardMetrics: Metric[] = [
  { label: "Marketing Health", value: "84", delta: 12, trend: "up" },
  { label: "Posts This Month", value: "24", delta: 5, trend: "up" },
  { label: "New Leads", value: "142", delta: -2, trend: "down" },
  { label: "Avg Engagement", value: "4.2%", delta: 0.8, trend: "up" },
];

export const leads: Lead[] = [
  {
    id: "l-1",
    name: "Sarah Johnson",
    handle: "@sarahjohnson_vc",
    platform: "x",
    intent: "high",
    source: "Liked product launch thread",
    timestamp: "2h ago",
    status: "new",
  },
  {
    id: "l-2",
    name: "Marcos Tech Lead",
    handle: "@techlead_marcos",
    platform: "linkedin",
    intent: "medium",
    source: "Commented on technical deep dive",
    timestamp: "5h ago",
    status: "contacted",
  },
];

export const upcomingPosts: Post[] = [
  {
    id: "p-1",
    content: "We're thrilled to announce Meridian 2.0...",
    platform: "linkedin",
    status: "scheduled",
    scheduledFor: "Today, 10:00 AM",
  },
  {
    id: "p-2",
    content: "Design systems shouldn't slow you down. Here's why 🧵",
    platform: "x",
    status: "scheduled",
    scheduledFor: "Tomorrow, 2:00 PM",
  },
];

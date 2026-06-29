import { Workspace, User, Metric, Lead, Post, Competitor, LibraryAsset, Template, NotificationItem, Invoice, TeamMember } from "./types";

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

export const teamMembers: TeamMember[] = [
  { id: "tm-1", name: "Aiko Tanaka", email: "aiko@meridian.studio", avatar: "AT", role: "Admin", lastActive: "Just now" },
  { id: "tm-2", name: "Marcus Webb", email: "marcus@meridian.studio", avatar: "MW", role: "Editor", lastActive: "2h ago" },
  { id: "tm-3", name: "Sofia Chen", email: "sofia@meridian.studio", avatar: "SC", role: "Viewer", lastActive: "1d ago" },
];

export const invoices: Invoice[] = [
  { id: "inv-1", date: "Jul 29, 2025", description: "Pro Plan - Monthly", amount: "$79.00", status: "Paid" },
  { id: "inv-2", date: "Jun 29, 2025", description: "Pro Plan - Monthly", amount: "$79.00", status: "Paid" },
  { id: "inv-3", date: "May 29, 2025", description: "Pro Plan - Monthly", amount: "$79.00", status: "Paid" },
  { id: "inv-4", date: "Apr 29, 2025", description: "Pro Plan - Monthly", amount: "$79.00", status: "Paid" },
  { id: "inv-5", date: "Mar 29, 2025", description: "Pro Plan - Monthly", amount: "$79.00", status: "Paid" },
];

export const notificationItems: NotificationItem[] = [
  { id: "n-1", type: "lead", title: "New high-intent lead", description: "New high-intent lead from LinkedIn: @sarahjohnson_vc", timestamp: "2h ago", read: false },
  { id: "n-2", type: "error", title: "Post failed", description: "X API rejected the image format for your scheduled post.", timestamp: "3h ago", read: false },
  { id: "n-3", type: "competitor", title: "Competitor alert", description: "Figma launched a new feature: AI Design Gen.", timestamp: "5h ago", read: false },
  { id: "n-4", type: "review", title: "Content ready for review", description: "Marcus submitted 3 LinkedIn posts for your approval.", timestamp: "1d ago", read: true },
  { id: "n-5", type: "ai", title: "AI generation complete", description: "The Q3 Brand Campaign has been drafted.", timestamp: "1d ago", read: true },
  { id: "n-6", type: "mention", title: "Team mention", description: "Sofia mentioned you in 'August Newsletter'.", timestamp: "2d ago", read: true },
  { id: "n-7", type: "report", title: "Analytics report", description: "Your weekly marketing performance report is ready.", timestamp: "3d ago", read: true },
  { id: "n-8", type: "billing", title: "Billing alert", description: "Your Pro Plan will renew in 3 days.", timestamp: "4d ago", read: true },
];

export const templates: Template[] = Array.from({ length: 12 }).map((_, i) => ({
  id: `tpl-${i}`,
  name: `Template ${i + 1}`,
  category: ["Social Post", "Email", "Campaign Brief", "Brand Voice", "Video Script"][i % 5],
  preview: "This is a preview of the template content with {{variable}}.",
  content: "Full template content with {{variable}} goes here.",
}));

export const libraryAssets: LibraryAsset[] = Array.from({ length: 12 }).map((_, i) => ({
  id: `asset-${i}`,
  name: `Asset_${i + 1}.${["png", "mp4", "pdf", "svg"][i % 4]}`,
  type: ["image", "video", "document", "logo"][i % 4] as "image" | "video" | "document" | "logo",
  size: "2.4 MB",
  date: "Oct 24, 2025",
  tags: ["campaign", "q3", "social", "internal"][i % 4] ? [ ["campaign", "q3", "social", "internal"][i % 4] ] : [],
}));

export const competitors: Competitor[] = [
  { id: "c-1", name: "Figma", domain: "figma.com", platforms: ["linkedin", "x", "instagram", "youtube"] },
  { id: "c-2", name: "Canva", domain: "canva.com", platforms: ["linkedin", "x", "instagram", "youtube", "tiktok"] },
  { id: "c-3", name: "Adobe Express", domain: "adobe.com/express", platforms: ["linkedin", "x", "instagram", "youtube"] },
];

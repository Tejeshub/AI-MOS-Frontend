import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Grid, List, Upload, Image, Film, FileText, Download, Trash2, Folder, Tag } from "lucide-react";
import { toast } from "sonner";

type AssetType = "Image" | "Video" | "Logo" | "Document";
type ViewMode = "grid" | "list";

interface Asset {
  id: string;
  name: string;
  type: AssetType;
  size: string;
  date: string;
  tags: string[];
  color: string;
}

const ASSETS: Asset[] = [
  { id: "a1", name: "meridian-hero-banner.png", type: "Image", size: "2.4 MB", date: "Jun 28", tags: ["branding","hero"], color: "bg-violet-500/20" },
  { id: "a2", name: "product-demo-reel.mp4", type: "Video", size: "48 MB", date: "Jun 27", tags: ["demo","product"], color: "bg-blue-500/20" },
  { id: "a3", name: "meridian-logo-full.svg", type: "Logo", size: "12 KB", date: "Jun 25", tags: ["logo","brand"], color: "bg-amber-500/20" },
  { id: "a4", name: "q3-media-kit.pdf", type: "Document", size: "1.1 MB", date: "Jun 24", tags: ["media-kit"], color: "bg-emerald-500/20" },
  { id: "a5", name: "team-photo-2026.jpg", type: "Image", size: "3.8 MB", date: "Jun 22", tags: ["team","culture"], color: "bg-pink-500/20" },
  { id: "a6", name: "founder-interview.mp4", type: "Video", size: "124 MB", date: "Jun 20", tags: ["video","founder"], color: "bg-sky-500/20" },
  { id: "a7", name: "meridian-icon-mark.svg", type: "Logo", size: "8 KB", date: "Jun 18", tags: ["logo","icon"], color: "bg-amber-500/20" },
  { id: "a8", name: "brand-guidelines-v3.pdf", type: "Document", size: "4.2 MB", date: "Jun 15", tags: ["brand","guidelines"], color: "bg-teal-500/20" },
  { id: "a9", name: "product-screenshot-dash.png", type: "Image", size: "890 KB", date: "Jun 14", tags: ["product","screenshot"], color: "bg-indigo-500/20" },
  { id: "a10", name: "social-cover-linkedin.png", type: "Image", size: "1.2 MB", date: "Jun 12", tags: ["social","linkedin"], color: "bg-blue-500/20" },
  { id: "a11", name: "explainer-video-v2.mp4", type: "Video", size: "67 MB", date: "Jun 10", tags: ["explainer"], color: "bg-purple-500/20" },
  { id: "a12", name: "press-release-june.docx", type: "Document", size: "340 KB", date: "Jun 8", tags: ["press","pr"], color: "bg-rose-500/20" },
];

const typeIcon: Record<AssetType, React.ElementType> = { Image: Image, Video: Film, Logo: Tag, Document: FileText };
const folders = ["All Assets", "Images", "Videos", "Logos", "Documents"];
const tags = ["branding", "hero", "product", "logo", "team", "social", "press"];

export default function Library() {
  const [view, setView] = useState<ViewMode>("grid");
  const [search, setSearch] = useState("");
  const [activeFolder, setActiveFolder] = useState("All Assets");
  const [typeFilter, setTypeFilter] = useState<AssetType | "All">("All");
  const [hovered, setHovered] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);

  const filtered = ASSETS.filter(a => {
    const folderMatch = activeFolder === "All Assets" || a.type === activeFolder.slice(0, -1) as AssetType || (activeFolder === "Logos" && a.type === "Logo");
    const typeMatch = typeFilter === "All" || a.type === typeFilter;
    const searchMatch = a.name.toLowerCase().includes(search.toLowerCase()) || a.tags.some(t => t.includes(search.toLowerCase()));
    return folderMatch && typeMatch && searchMatch;
  });

  return (
    <div className="flex h-full">
      <div className="w-52 shrink-0 p-4 border-r border-border/50 space-y-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground px-2 mb-2">Folders</p>
          {folders.map(f => (
            <button key={f} onClick={() => setActiveFolder(f)} className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${activeFolder === f ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground hover:bg-secondary"}`}>
              <Folder className="w-4 h-4 shrink-0" />
              {f}
            </button>
          ))}
        </div>
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground px-2 mb-2">Tags</p>
          <div className="flex flex-wrap gap-1.5 px-2">
            {tags.map(t => (
              <button key={t} className="px-2 py-0.5 rounded-full text-xs bg-secondary text-muted-foreground hover:bg-primary/20 hover:text-primary transition-all">#{t}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 p-6 space-y-4 overflow-y-auto">
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search assets..." className="bg-card pl-9 h-9" />
          </div>
          <div className="flex items-center gap-2">
            <select className="h-9 px-2.5 rounded-lg bg-card border border-border text-sm text-muted-foreground" value={typeFilter} onChange={e => setTypeFilter(e.target.value as AssetType | "All")}>
              <option value="All">All types</option>
              {(["Image","Video","Logo","Document"] as AssetType[]).map(t => <option key={t}>{t}</option>)}
            </select>
            <div className="flex gap-1 p-1 bg-card border border-border/50 rounded-lg">
              <button onClick={() => setView("grid")} className={`p-1.5 rounded ${view === "grid" ? "bg-primary/20 text-primary" : "text-muted-foreground"}`}><Grid className="w-4 h-4" /></button>
              <button onClick={() => setView("list")} className={`p-1.5 rounded ${view === "list" ? "bg-primary/20 text-primary" : "text-muted-foreground"}`}><List className="w-4 h-4" /></button>
            </div>
            <Button size="sm" className="bg-primary text-primary-foreground gap-1.5 h-9" onClick={() => toast.info("File upload dialog")}><Upload className="w-4 h-4" />Upload</Button>
          </div>
        </motion.div>

        <div
          onDragOver={e => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={e => { e.preventDefault(); setDragging(false); toast.success("Files uploading..."); }}
          className={`border-2 border-dashed rounded-xl py-4 px-6 text-center transition-all ${dragging ? "border-primary bg-primary/5" : "border-border/30 hover:border-border/50"}`}
        >
          <p className="text-sm text-muted-foreground"><span className="font-medium text-foreground">Drop files here</span> or use the Upload button · PNG, JPG, SVG, MP4, PDF</p>
        </div>

        {view === "grid" ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {filtered.map((a, i) => {
              const Icon = typeIcon[a.type];
              return (
                <motion.div
                  key={a.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="relative group rounded-xl overflow-hidden border border-border/50 bg-card cursor-pointer"
                  onMouseEnter={() => setHovered(a.id)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <div className={`aspect-square ${a.color} flex items-center justify-center`}>
                    <Icon className="w-10 h-10 text-white/40" />
                  </div>
                  <div className="p-2.5">
                    <p className="text-xs font-medium text-foreground truncate">{a.name}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <Badge variant="secondary" className="text-[10px] px-1.5 py-0">{a.type}</Badge>
                      <span className="text-[10px] text-muted-foreground/60">{a.date}</span>
                    </div>
                  </div>
                  {hovered === a.id && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 bg-black/60 flex items-center justify-center gap-2">
                      <button className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white" onClick={() => toast.info("Asset in use")}><Tag className="w-4 h-4" /></button>
                      <button className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white" onClick={() => toast.info("Downloading...")}><Download className="w-4 h-4" /></button>
                      <button className="p-2 rounded-lg bg-white/10 hover:bg-destructive/60 text-white" onClick={() => toast.error("Asset deleted")}><Trash2 className="w-4 h-4" /></button>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="border border-border/50 rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead><tr className="border-b border-border/50 bg-secondary/30">
                {["Name","Type","Size","Date","Tags",""].map(h => <th key={h} className="text-left py-3 px-4 text-xs font-medium text-muted-foreground">{h}</th>)}
              </tr></thead>
              <tbody>
                {filtered.map((a, i) => {
                  const Icon = typeIcon[a.type];
                  return (
                    <motion.tr key={a.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }} className="border-b border-border/30 last:border-0 hover:bg-secondary/20 transition-colors group">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-lg ${a.color} flex items-center justify-center shrink-0`}><Icon className="w-4 h-4 text-white/50" /></div>
                          <span className="font-medium text-foreground truncate max-w-[180px]">{a.name}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4"><Badge variant="secondary" className="text-xs">{a.type}</Badge></td>
                      <td className="py-3 px-4 text-muted-foreground">{a.size}</td>
                      <td className="py-3 px-4 text-muted-foreground">{a.date}</td>
                      <td className="py-3 px-4"><div className="flex gap-1">{a.tags.slice(0, 2).map(t => <span key={t} className="text-[10px] px-1.5 py-0.5 rounded-full bg-secondary text-muted-foreground">#{t}</span>)}</div></td>
                      <td className="py-3 px-4">
                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button size="icon" variant="ghost" className="w-7 h-7" onClick={() => toast.info("Downloading...")}><Download className="w-3.5 h-3.5" /></Button>
                          <Button size="icon" variant="ghost" className="w-7 h-7 text-destructive hover:text-destructive" onClick={() => toast.error("Asset deleted")}><Trash2 className="w-3.5 h-3.5" /></Button>
                        </div>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {filtered.length === 0 && (
          <div className="text-center py-12">
            <Upload className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
            <p className="font-medium text-foreground">No assets found</p>
            <p className="text-sm text-muted-foreground mt-1">Try adjusting your search or upload new assets.</p>
          </div>
        )}
      </div>
    </div>
  );
}

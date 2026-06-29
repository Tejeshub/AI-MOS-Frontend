import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Target, Zap, LayoutDashboard, Share2 } from "lucide-react";
import { SiInstagram, SiX, SiMeta, SiGoogle, SiYoutube, SiTiktok } from "react-icons/si";
import { Linkedin } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground overflow-x-hidden">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center text-primary-foreground font-serif font-bold text-xl">
            A
          </div>
          <span className="font-serif font-semibold text-xl tracking-tight">AIMOS</span>
        </div>
        <div className="flex items-center gap-6">
          <Link href="/signin" className="text-sm font-medium hover:text-primary transition-colors">Sign in</Link>
          <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Link href="/signup">Start free</Link>
          </Button>
        </div>
      </nav>

      {/* Hero */}
      <main className="pt-24 pb-32 px-8 max-w-7xl mx-auto flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/50 border border-border/50 text-sm font-medium mb-8"
        >
          <Sparkles className="w-4 h-4 text-primary" />
          <span>Meet your new AI Marketing Team</span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-6xl md:text-8xl font-serif font-bold tracking-tight leading-[1.1] mb-8 max-w-4xl"
        >
          Your entire marketing team, <span className="text-primary italic">automated.</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xl md:text-2xl text-muted-foreground max-w-2xl mb-12 font-light"
        >
          Stop doing marketing. AIMOS handles research, strategy, content generation, and publishing so you can focus on building your product.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <Button asChild size="lg" className="h-14 px-8 text-lg w-full sm:w-auto bg-foreground text-background hover:bg-foreground/90">
            <Link href="/signup">
              Start free <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-14 px-8 text-lg w-full sm:w-auto border-border bg-card hover:bg-secondary/50">
            <Link href="/dashboard">See how it works</Link>
          </Button>
        </motion.div>

        {/* Social Proof */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-24 w-full"
        >
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-8">Seamlessly integrated with</p>
          <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16 text-muted-foreground/50">
            <Linkedin className="w-8 h-8 hover:text-foreground transition-colors" />
            <SiX className="w-8 h-8 hover:text-foreground transition-colors" />
            <SiInstagram className="w-8 h-8 hover:text-foreground transition-colors" />
            <SiMeta className="w-8 h-8 hover:text-foreground transition-colors" />
            <SiGoogle className="w-8 h-8 hover:text-foreground transition-colors" />
            <SiYoutube className="w-8 h-8 hover:text-foreground transition-colors" />
            <SiTiktok className="w-8 h-8 hover:text-foreground transition-colors" />
          </div>
        </motion.div>
      </main>

      {/* Mini Dashboard Preview */}
      <section className="px-8 pb-32 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-2xl border border-border/50 bg-card/30 backdrop-blur-xl p-4 shadow-2xl overflow-hidden relative"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-primary/5 pointer-events-none" />
          <div className="rounded-xl border border-border/50 bg-background overflow-hidden aspect-video flex items-center justify-center relative">
            <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay pointer-events-none"></div>
            <div className="flex flex-col items-center gap-4 text-muted-foreground">
              <LayoutDashboard className="w-12 h-12 text-border" />
              <p className="font-medium">Dashboard Interface Preview</p>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

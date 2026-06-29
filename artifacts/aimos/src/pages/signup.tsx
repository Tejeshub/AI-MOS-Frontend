import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { SiGoogle } from "react-icons/si";

export default function SignUp() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden">
      <motion.div
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle at center, hsl(var(--primary)/0.2) 0%, transparent 70%)",
          backgroundSize: "200% 200%",
        }}
      />
      
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md p-8 rounded-2xl bg-card border border-border/50 shadow-2xl relative z-10"
      >
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-primary mx-auto flex items-center justify-center text-primary-foreground font-serif font-bold text-2xl mb-6">
            A
          </div>
          <h1 className="text-3xl font-serif font-bold text-foreground mb-2">Create your account</h1>
          <p className="text-muted-foreground text-sm">Join AIMOS and build your AI marketing team.</p>
        </div>

        <form className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Name</label>
            <Input type="text" placeholder="Jane Doe" className="bg-background" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Email</label>
            <Input type="email" placeholder="name@company.com" className="bg-background" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Password</label>
            <Input type="password" placeholder="••••••••" className="bg-background" />
          </div>
          
          <div className="flex items-center space-x-2 my-4">
            <Checkbox id="terms" />
            <label
              htmlFor="terms"
              className="text-xs text-muted-foreground font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              I agree to the <a href="#" className="text-primary hover:underline">Terms of Service</a> and <a href="#" className="text-primary hover:underline">Privacy Policy</a>.
            </label>
          </div>

          <Button className="w-full h-11 bg-primary text-primary-foreground font-semibold mt-2" asChild>
            <Link href="/onboarding">Create account</Link>
          </Button>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border/50"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">Or sign up with</span>
            </div>
          </div>

          <Button variant="outline" type="button" className="w-full h-11 bg-background border-border/50">
            <SiGoogle className="w-4 h-4 mr-2" />
            Google
          </Button>
        </form>

        <div className="mt-8 text-center text-sm text-muted-foreground">
          Already have an account? <Link href="/signin" className="text-primary hover:underline">Sign in</Link>
        </div>
      </motion.div>
    </div>
  );
}
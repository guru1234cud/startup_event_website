"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Bot, Code2, Sparkles, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

const MESSAGES = [
  { role: "agent", text: "Analyzing code context for issue LIN-402..." },
  { role: "agent", text: "I've identified a race condition in the useInView hook implementation." },
  { role: "agent", text: "Proposed fix: Add a ResizeObserver cleanup to prevent memory leaks." },
  { role: "system", text: "Linear Agent updated status to In Progress" },
];

export function BuildSection() {
  const [messages, setMessages] = useState<typeof MESSAGES>([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < MESSAGES.length) {
      const timer = setTimeout(() => {
        setMessages((prev) => [...prev, MESSAGES[index]]);
        setIndex((i) => i + 1);
      }, index === 0 ? 1000 : 2500);
      return () => clearTimeout(timer);
    }
  }, [index]);

  return (
    <section className="py-32 lg:py-40 max-w-[1080px] mx-auto px-6 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        {/* Left Side */}
        <div className="lg:col-span-5 space-y-10">
          <div className="space-y-4">
             <Badge variant="accent">3.0 Build</Badge>
             <h2 className="text-4xl lg:text-5xl font-medium text-foreground leading-tight">
               Build with AI-native workflows
             </h2>
             <p className="text-lg text-secondary leading-relaxed">
               Engineers do their best work when they&apos;re in the flow. Linear AI removes the friction of documentation and status updates.
             </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3 p-4 bg-surface rounded-xl border border-border">
               <Code2 size={20} className="text-accent" />
               <span className="text-sm font-medium">Automatic branch tracking</span>
            </div>
            <div className="flex items-center gap-3 p-4 bg-surface rounded-xl border border-border">
               <Sparkles size={20} className="text-accent" />
               <span className="text-sm font-medium">AI-generated changelogs</span>
            </div>
          </div>

          <a href="#" className="inline-flex items-center gap-2 text-accent hover:text-accent-hover font-medium transition-colors">
            3.0 Build <ChevronRight size={16} />
          </a>
        </div>

        {/* Right Side - Issue Detail Mockup */}
        <div className="lg:col-span-7 h-[550px]">
           <Card className="h-full border-border/50 bg-surface/30 flex overflow-hidden">
              {/* Sidebar List */}
              <div className="w-1/3 border-r border-border bg-background/50 p-4 space-y-4 hidden md:block">
                 <div className="flex justify-between items-center mb-6">
                    <span className="text-[10px] font-medium text-tertiary">ISSUES</span>
                 </div>
                 {[1, 2, 3, 4].map((i) => (
                   <div key={i} className={cn("p-2 rounded-lg space-y-2", i === 1 ? "bg-muted" : "opacity-40")}>
                      <div className="flex justify-between">
                         <div className="w-12 h-2 bg-tertiary rounded" />
                         <div className="w-3 h-3 bg-tertiary rounded-full" />
                      </div>
                      <div className="w-full h-3 bg-tertiary rounded" />
                   </div>
                 ))}
              </div>

              {/* Main Detail Area */}
              <div className="flex-1 flex flex-col">
                 {/* Detail Header */}
                 <div className="p-6 border-b border-border bg-background/20">
                    <div className="flex items-center gap-2 text-[10px] text-tertiary mb-3">
                       <span>LIN-402</span>
                       <span>/</span>
                       <span>Performance</span>
                    </div>
                    <h3 className="text-lg font-medium text-foreground">Optimize viewport intersection observer</h3>
                 </div>

                 {/* Activity Feed */}
                 <div className="flex-1 p-6 space-y-6 overflow-hidden relative">
                    <AnimatePresence>
                       {messages.map((msg, idx) => (
                         <motion.div
                           key={idx}
                           initial={{ opacity: 0, x: -10 }}
                           animate={{ opacity: 1, x: 0 }}
                           className="flex gap-4 items-start"
                         >
                            {msg.role === "agent" ? (
                              <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-white shrink-0">
                                <Bot size={16} />
                              </div>
                            ) : (
                              <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-accent shrink-0">
                                <CheckCircle2 size={16} />
                              </div>
                            )}
                            <div className="space-y-1">
                               <p className="text-[10px] text-tertiary font-medium">
                                 {msg.role === "agent" ? "LINEAR AGENT" : "SYSTEM"}
                               </p>
                               <p className={cn(
                                 "text-xs leading-relaxed",
                                 msg.role === "agent" ? "text-foreground" : "text-secondary italic"
                               )}>
                                 {msg.text}
                               </p>
                            </div>
                         </motion.div>
                       ))}
                    </AnimatePresence>
                    
                    {index < MESSAGES.length && (
                      <div className="flex gap-4 items-center">
                         <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent animate-pulse">
                            <Bot size={16} />
                         </div>
                         <div className="flex gap-1">
                            <div className="w-1 h-1 bg-accent rounded-full animate-bounce [animation-delay:-0.3s]" />
                            <div className="w-1 h-1 bg-accent rounded-full animate-bounce [animation-delay:-0.15s]" />
                            <div className="w-1 h-1 bg-accent rounded-full animate-bounce" />
                         </div>
                      </div>
                    )}

                    {/* Faded Background Code */}
                    <div className="absolute inset-x-6 bottom-0 top-[60%] opacity-5 pointer-events-none font-mono text-[10px] overflow-hidden">
                       <pre className="text-accent whitespace-pre">
{`function useInView(options) {
  const [ref, setRef] = useState(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!ref) return;
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
    }, options);
    observer.observe(ref);
    return () => observer.disconnect();
  }, [ref, options]);

  return [setRef, inView];
}`}
                       </pre>
                    </div>
                 </div>
              </div>
           </Card>
        </div>
      </div>
    </section>
  );
}

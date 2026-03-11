"use client";

import React, { useState, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Slack, MessageSquare, Bot } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

const TABS = [
  { id: "1.1", label: "Linear Agent", icon: Bot },
  { id: "1.2", label: "Triage", icon: MessageSquare },
  { id: "1.3", label: "Customer Requests", icon: Slack },
];

const COLUMNS = [
  { name: "Backlog", count: 12 },
  { name: "Todo", count: 4 },
  { name: "In Progress", count: 2 },
  { name: "Done", count: 85 },
];

const ISSUES = [
  { id: "LIN-101", title: "Improve AI response latency", label: "Performance", color: "text-red-400" },
  { id: "LIN-204", title: "Redesign dashboard navigation", label: "Design", color: "text-purple-400" },
  { id: "LIN-105", title: "Fix edge case in auth flow", label: "Bug", color: "text-amber-400" },
  { id: "LIN-302", title: "Implement new diff viewer", label: "Feature", color: "text-blue-400" },
];

const emptySubscribe = () => () => {};

export function IntakeSection() {
  const [activeTab, setActiveTab] = useState(TABS[0].id);
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!isMounted) return <div className="py-32 lg:py-40 h-[600px]" />;

  return (
    <section className="py-32 lg:py-40 max-w-[1080px] mx-auto px-6 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        {/* Left Side */}
        <div className="lg:col-span-5 space-y-10">
          <div className="space-y-4">
             <Badge variant="accent">1.0 Intake</Badge>
             <h2 className="text-4xl lg:text-5xl font-medium text-foreground leading-tight">
               Make product operations self-driving
             </h2>
             <p className="text-lg text-secondary leading-relaxed">
               Capture every request, bug, and feature idea. Linear AI automatically triages and routes tasks, so you can focus on building.
             </p>
          </div>

          <div className="flex flex-col gap-2">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center gap-4 p-4 rounded-xl transition-all text-left",
                  activeTab === tab.id 
                    ? "bg-surface border border-border text-foreground" 
                    : "text-secondary hover:text-foreground"
                )}
              >
                <div className={cn(
                  "w-10 h-10 rounded-lg flex items-center justify-center border transition-colors",
                  activeTab === tab.id ? "border-accent bg-accent/10 text-accent" : "border-border bg-muted/50"
                )}>
                  <tab.icon size={18} />
                </div>
                <div>
                  <div className="text-xs font-mono opacity-50">{tab.id}</div>
                  <div className="font-medium">{tab.label}</div>
                </div>
              </button>
            ))}
          </div>

          <a href="#" className="inline-flex items-center gap-2 text-accent hover:text-accent-hover font-medium transition-colors">
            1.0 Intake <ChevronRight size={16} />
          </a>
        </div>

        {/* Right Side - Animated UI */}
        <div className="lg:col-span-7 h-[500px] relative">
           <AnimatePresence mode="wait">
               <motion.div
                 key={activeTab}
                 initial={{ opacity: 0, x: 20 }}
                 animate={{ opacity: 1, x: 0 }}
                 exit={{ opacity: 0, x: -20 }}
                 transition={{ duration: 0.5, ease: "easeOut" }}
                 className="w-full h-full"
               >
                 <Card className="h-full border-border/50 bg-surface/30 p-6 flex flex-col gap-6">
                    {/* Fake Kanban Header */}
                    <div className="grid grid-cols-4 gap-4">
                      {COLUMNS.map((col) => (
                        <div key={col.name} className="flex items-center justify-between border-b border-border pb-2">
                          <span className="text-[10px] font-medium uppercase tracking-widest text-tertiary">{col.name}</span>
                          <span className="text-[10px] text-tertiary font-mono">{col.count}</span>
                        </div>
                      ))}
                    </div>

                    {/* Kanban Columns with staggered cards */}
                    <div className="grid grid-cols-4 gap-4 flex-1">
                       <div className="space-y-3">
                         {ISSUES.map((issue, idx) => (
                           <motion.div
                             key={issue.id}
                             initial={{ opacity: 0, scale: 0.9 }}
                             animate={{ opacity: 1, scale: 1 }}
                             transition={{ delay: idx * 0.1 }}
                             className="p-3 bg-background border border-border rounded-lg shadow-sm"
                           >
                             <div className="flex items-center justify-between mb-2">
                               <span className="text-[10px] font-mono text-tertiary">{issue.id}</span>
                               <div className={cn("w-1.5 h-1.5 rounded-full bg-current", issue.color)} />
                             </div>
                             <p className="text-xs text-foreground font-medium mb-3">{issue.title}</p>
                             <Badge className="text-[9px] px-2 py-0.5">{issue.label}</Badge>
                           </motion.div>
                         ))}
                       </div>
                       <div className="space-y-3 opacity-20">
                          <div className="h-24 border border-dashed border-border rounded-lg" />
                          <div className="h-24 border border-dashed border-border rounded-lg" />
                       </div>
                       <div className="space-y-3 opacity-10">
                          <div className="h-24 border border-dashed border-border rounded-lg" />
                       </div>
                       <div className="space-y-3 opacity-5">
                          <div className="h-24 border border-dashed border-border rounded-lg" />
                       </div>
                    </div>

                    {/* AI Feed Overlay if 1.1 active */}
                    {activeTab === "1.1" && (
                      <motion.div 
                        initial={{ y: 50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="absolute bottom-10 left-10 right-10 bg-surface border border-accent/30 rounded-xl p-4 shadow-2xl backdrop-blur-md"
                      >
                         <div className="flex items-start gap-4">
                           <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-white shrink-0">
                             <Bot size={16} />
                           </div>
                           <div className="space-y-2">
                              <p className="text-sm font-medium">Linear Agent</p>
                              <p className="text-xs text-secondary italic">&quot;I&apos;ve categorized LIN-101 as Performance and assigned it to the Infrastructure team based on the Slack discussion.&quot;</p>
                              <div className="flex gap-2">
                                 <div className="h-1 w-12 bg-accent rounded-full animate-pulse" />
                                 <div className="h-1 w-8 bg-accent/40 rounded-full" />
                              </div>
                           </div>
                         </div>
                      </motion.div>
                    )}
                 </Card>
               </motion.div>
           </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

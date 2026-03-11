"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronRight, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

const PROJECTS = [
  { name: "Mobile App 2.0", duration: "Mar - Jun", color: "bg-accent", progress: 65 },
  { name: "AI Integration", duration: "Apr - May", color: "bg-purple-500", progress: 40 },
  { name: "Security Audit", duration: "May - Jul", color: "bg-blue-500", progress: 10 },
  { name: "Dashboard Redesign", duration: "Jun - Aug", color: "bg-amber-500", progress: 0 },
];

export function PlanSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section ref={containerRef} className="py-32 lg:py-40 max-w-[1080px] mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Right Side UI first on mobile, but keeping left side text for consistency */}
        <div className="lg:col-span-5 space-y-8 lg:order-2">
           <Badge variant="accent">2.0 Plan</Badge>
           <h2 className="text-4xl lg:text-5xl font-medium text-foreground leading-tight">
             Define the product direction
           </h2>
           <p className="text-lg text-secondary leading-relaxed">
             Align your team around a shared roadmap. Visualize dependencies, manage capacity, and track progress in real-time.
           </p>
           <a href="#" className="inline-flex items-center gap-2 text-accent hover:text-accent-hover font-medium transition-colors">
            2.0 Plan <ChevronRight size={16} />
          </a>
        </div>

        {/* Left Side - Gantt Chart UI */}
        <div className="lg:col-span-7 lg:order-1">
          <Card className="p-8 border-border/50 bg-surface/30 overflow-hidden">
             <div className="flex items-center justify-between mb-8">
               <div className="flex items-center gap-2">
                 <Calendar size={16} className="text-secondary" />
                 <span className="text-sm font-medium">Roadmap Q1-Q2</span>
               </div>
               <div className="flex gap-4">
                  {["Mar", "Apr", "May", "Jun", "Jul"].map(m => (
                    <span key={m} className="text-[10px] uppercase tracking-widest text-tertiary">{m}</span>
                  ))}
               </div>
             </div>

             <div className="space-y-6 relative">
                {PROJECTS.map((project, i) => (
                  <div key={project.name} className="space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-foreground font-medium">{project.name}</span>
                      <span className="text-tertiary">{project.duration}</span>
                    </div>
                    <div className="h-4 bg-muted rounded-full overflow-hidden relative">
                       <motion.div
                         initial={{ width: 0 }}
                         whileInView={{ width: `${project.progress}%` }}
                         transition={{ duration: 1.5, delay: i * 0.2, ease: "circOut" }}
                         className={`absolute inset-y-0 left-0 ${project.color} rounded-full flex items-center justify-end px-2`}
                       >
                         {project.progress > 20 && <div className="w-1 h-1 bg-white/50 rounded-full" />}
                       </motion.div>
                    </div>
                  </div>
                ))}

                {/* Vertical Indicator Line */}
                <motion.div 
                  style={{ x }}
                  className="absolute top-0 bottom-0 left-[40%] w-px bg-accent/30 z-10"
                >
                   <div className="absolute top-0 -translate-x-1/2 -translate-y-full px-2 py-1 bg-accent text-white text-[8px] rounded">TODAY</div>
                </motion.div>
             </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

"use client";

import React from "react";
import { motion } from "framer-motion";
import { Command } from "lucide-react";
import { Card } from "@/components/ui/Card";

const SHORTCUTS = [
  { key: "C", action: "Create new issue" },
  { key: "K", action: "Open command menu" },
  { key: "/", action: "Search" },
  { key: "?", action: "Keyboard shortcuts" },
];

export function SpeedSection() {
  return (
    <section className="py-32 lg:py-60 bg-background relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-[1080px] mx-auto px-6 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <div className="w-16 h-16 rounded-2xl bg-surface border border-border flex items-center justify-center text-accent mb-8 mx-auto shadow-2xl">
             <Command size={32} />
          </div>
          <h2 className="text-5xl lg:text-7xl font-light tracking-tight text-foreground mb-6">
            Keyboard-first. <br />
            <span className="text-secondary">Blazing fast.</span>
          </h2>
          <p className="text-xl text-secondary max-w-[600px] mx-auto">
            Experience the speed of a native application with the accessibility of the web.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-[800px]">
           {SHORTCUTS.map((s, i) => (
             <motion.div
               key={s.key}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               transition={{ delay: i * 0.1 }}
             >
                <Card className="p-6 bg-surface/50 backdrop-blur-sm border-border/50 hover:border-accent/40 transition-colors group">
                   <div className="w-10 h-10 rounded-lg bg-background border border-border flex items-center justify-center text-sm font-mono font-bold mb-4 group-hover:text-accent transition-colors">
                      {s.key}
                   </div>
                   <p className="text-xs text-secondary font-medium text-left">{s.action}</p>
                </Card>
             </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
}

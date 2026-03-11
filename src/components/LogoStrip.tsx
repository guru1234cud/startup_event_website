"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Zap, 
  Shield, 
  Cpu, 
  Globe, 
  Cloud, 
  Command, 
  Boxes,
  Code2
} from "lucide-react";

const LOGOS = [
  { name: "Vercel", icon: Zap },
  { name: "Sentry", icon: Shield },
  { name: "Retool", icon: Cpu },
  { name: "Arc", icon: Globe },
  { name: "Ramp", icon: Command },
  { name: "Raycast", icon: Boxes },
  { name: "Mercury", icon: Cloud },
  { name: "Replicate", icon: Code2 },
];

export function LogoStrip() {
  return (
    <div className="py-20 flex flex-col items-center overflow-hidden">
      <p className="text-xs uppercase tracking-[0.2em] text-tertiary mb-10">
        Trusted by teams at
      </p>
      
      <div className="relative flex w-full max-w-[1200px]">
        {/* Gradient Fades */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />

        <motion.div
          animate={{
            x: [0, -1035],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex gap-20 items-center whitespace-nowrap px-10"
        >
          {[...LOGOS, ...LOGOS, ...LOGOS].map((logo, i) => (
            <div
              key={i}
              className="flex items-center gap-2 text-secondary/30 hover:text-foreground transition-colors cursor-default"
            >
              <logo.icon size={24} />
              <span className="font-semibold text-xl tracking-tight">{logo.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

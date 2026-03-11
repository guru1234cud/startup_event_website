"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Zap, Command, Layers } from "lucide-react";
import { Card } from "@/components/ui/Card";

const FEATURES = [
  {
    label: "FIG 0.2",
    title: "Keyboard First",
    description: "Built for speed. Navigate with a keyboard and optimize your workflow with powerful command menus.",
    icon: Command,
  },
  {
    label: "FIG 0.3",
    title: "AI Workflows",
    description: "Automate repetitive tasks and let AI agents handle the triage, status updates, and documentation.",
    icon: Zap,
  },
  {
    label: "FIG 0.4",
    title: "Product Direction",
    description: "Align your team with roadmaps and projects that connect high-level strategy to daily tasks.",
    icon: Layers,
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.8,
      ease: [0.25, 0.1, 0.25, 1],
    },
  }),
};

export function Features() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} className="py-32 lg:py-40 max-w-[1080px] mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {FEATURES.map((feature, i) => (
          <motion.div
            key={feature.title}
            custom={i}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={cardVariants}
          >
            <Card className="p-8 h-full flex flex-col group hover:border-accent/30 transition-colors">
              <span className="text-[10px] font-medium tracking-widest text-tertiary mb-8">
                {feature.label}
              </span>
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent mb-6 group-hover:scale-110 transition-transform">
                <feature.icon size={20} />
              </div>
              <h3 className="text-xl font-medium text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-secondary leading-relaxed text-sm">
                {feature.description}
              </p>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

"use client";

import React from "react";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] },
  },
};

export function Hero() {
  return (
    <section className="relative min-h-screen pt-40 pb-20 overflow-hidden flex flex-col items-center">
      {/* Animated Background Mesh */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-accent/20 blur-[120px] rounded-full opacity-50" />
        <div className="absolute top-[10%] left-[20%] w-[400px] h-[400px] bg-purple-500/10 blur-[100px] rounded-full" />
        <div className="absolute top-[20%] right-[20%] w-[300px] h-[300px] bg-blue-500/10 blur-[100px] rounded-full" />
        
        {/* Dot Grid */}
        <div className="absolute inset-0 opacity-[0.15]" 
             style={{ backgroundImage: 'radial-gradient(var(--tertiary) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-[1080px] px-6 flex flex-col items-center text-center"
      >
        {/* Badge Pill */}
        <motion.div variants={itemVariants} className="mb-8">
          <Badge variant="outline" className="px-4 py-1.5 flex items-center gap-2 group cursor-pointer hover:border-accent/40 transition-colors">
            <span className="text-accent">NEW</span>
            <span className="w-[1px] h-3 bg-border" />
            <span>Linear Diffs (Beta)</span>
            <ChevronRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
          </Badge>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={itemVariants}
          className="text-[56px] lg:text-[88px] font-light leading-[1.05] tracking-tight mb-8 text-foreground max-w-[900px]"
        >
          The product development <br className="hidden md:block" /> system for teams and agents
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-secondary max-w-[600px] mb-12 leading-relaxed"
        >
          Purpose-built for planning and building products. <br className="hidden md:block" />
          Designed for the AI era.
        </motion.p>

        {/* CTAs */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-4 mb-20">
          <Button size="lg">Start for free</Button>
          <Button variant="ghost" size="lg" className="flex items-center gap-2">
            Read docs <ChevronRight size={16} />
          </Button>
        </motion.div>

        {/* Mockup Mockup */}
        <motion.div
          variants={itemVariants}
          style={{ willChange: 'transform' }}
          animate={{
            y: [0, -10, 0],
            rotateX: [0, 2, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="w-full max-w-[1000px] relative perspective-[1000px]"
        >
          <Card className="p-1 border-border/50 bg-surface/50 backdrop-blur-sm overflow-hidden shadow-2xl">
            <div className="bg-background rounded-xl overflow-hidden aspect-[16/9] relative">
              {/* Header Bar */}
              <div className="h-10 border-b border-border bg-surface/30 flex items-center px-4 gap-2">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-border" />
                  <div className="w-2.5 h-2.5 rounded-full bg-border" />
                  <div className="w-2.5 h-2.5 rounded-full bg-border" />
                </div>
                <div className="w-40 h-4 bg-muted rounded-full ml-4" />
              </div>
              
              {/* Fake Content Grid */}
              <div className="p-6 grid grid-cols-4 gap-6">
                <div className="col-span-1 space-y-4">
                  {[1, 2, 3, 4, 5].map(i => (
                    <div key={i} className="h-8 bg-surface rounded-lg w-full" />
                  ))}
                </div>
                <div className="col-span-3 space-y-6">
                   <div className="h-12 bg-surface rounded-xl w-3/4" />
                   <div className="grid grid-cols-2 gap-4">
                      <div className="h-40 bg-surface rounded-xl w-full" />
                      <div className="h-40 bg-surface rounded-xl w-full" />
                   </div>
                   <div className="h-32 bg-surface rounded-xl w-full" />
                </div>
              </div>

              {/* Shimmer Effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full animate-shimmer" />
            </div>
          </Card>
        </motion.div>
      </motion.div>
    </section>
  );
}

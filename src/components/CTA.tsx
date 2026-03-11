"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

export function CTA() {
  return (
    <section className="py-32 lg:py-60 relative overflow-hidden flex flex-col items-center justify-center">
       {/* Background Glow */}
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/20 blur-[180px] rounded-full pointer-events-none opacity-50" />
       
       <div className="max-w-[1080px] mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
             <h2 className="text-6xl lg:text-8xl font-light tracking-tight text-foreground mb-12">
               Start building <br /> with Linear
             </h2>
             <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" className="px-12 py-6 text-lg">Get Started</Button>
                <Button variant="ghost" size="lg" className="px-12 py-6 text-lg">Contact Sales</Button>
             </div>
          </motion.div>
       </div>
    </section>
  );
}

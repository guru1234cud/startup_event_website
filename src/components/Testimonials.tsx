"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";

const TESTIMONIALS = [
  {
    quote: "Linear is the only tool that actually helps us ship faster. The speed is addictive.",
    author: "Sarah Drasner",
    role: "VP of Engineering",
    company: "Netlify",
  },
  {
    quote: "The interface is so clean it makes project management almost enjoyable. Almost.",
    author: "Guillermo Rauch",
    role: "CEO",
    company: "Vercel",
  },
  {
    quote: "Linear Diffs changed how we do code reviews. It's built for the way we work.",
    author: "Amjad Masad",
    role: "Founder",
    company: "Replit",
  },
  {
    quote: "Finally, a tool that respects the engineer's workflow and time.",
    author: "Kelsey Hightower",
    role: "Principal Engineer",
    company: "Google Cloud",
  },
  {
    quote: "The best product development system I've used in 20 years of software.",
    author: "Nat Friedman",
    role: "Former CEO",
    company: "GitHub",
  },
  {
    quote: "Linear's keyboard shortcuts are second to none. I never touch my mouse.",
    author: "Tobi Lütke",
    role: "CEO",
    company: "Shopify",
  },
];

export function Testimonials() {
  return (
    <section className="py-32 lg:py-40 bg-background overflow-hidden">
      <div className="max-w-[1080px] mx-auto px-6 mb-20 text-center">
        <h2 className="text-4xl lg:text-5xl font-medium text-foreground mb-6">
          Loved by the world&apos;s <br /> most ambitious teams
        </h2>
      </div>

      <div className="flex flex-col gap-6 relative">
        {/* Top Row - Scrolling Left */}
        <motion.div
          animate={{ x: [0, -1200] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="flex gap-6 whitespace-nowrap px-6"
        >
          {[...TESTIMONIALS, ...TESTIMONIALS].map((t, i) => (
            <Card key={i} className="min-w-[350px] p-8 border-border/50 bg-surface/50">
               <p className="text-foreground font-medium mb-8 whitespace-normal leading-relaxed italic">
                 &quot;{t.quote}&quot;
               </p>
               <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-[10px] font-bold text-accent">
                    {t.author.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="text-left">
                     <p className="text-sm font-medium text-foreground">{t.author}</p>
                     <p className="text-[10px] text-tertiary uppercase tracking-widest">{t.role} · {t.company}</p>
                  </div>
               </div>
            </Card>
          ))}
        </motion.div>

        {/* Bottom Row - Scrolling Right */}
        <motion.div
          animate={{ x: [-1200, 0] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="flex gap-6 whitespace-nowrap px-6"
        >
          {[...TESTIMONIALS, ...TESTIMONIALS].reverse().map((t, i) => (
            <Card key={i} className="min-w-[350px] p-8 border-border/50 bg-surface/50">
               <p className="text-foreground font-medium mb-8 whitespace-normal leading-relaxed italic">
                 &quot;{t.quote}&quot;
               </p>
               <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-[10px] font-bold text-accent">
                    {t.author.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="text-left">
                     <p className="text-sm font-medium text-foreground">{t.author}</p>
                     <p className="text-[10px] text-tertiary uppercase tracking-widest">{t.role} · {t.company}</p>
                  </div>
               </div>
            </Card>
          ))}
        </motion.div>

        {/* Gradient Fades */}
        <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
      </div>
    </section>
  );
}

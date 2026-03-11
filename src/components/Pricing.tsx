"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

const PLANS = [
  {
    name: "Free",
    price: "$0",
    description: "For small teams and individuals",
    features: ["Unlimited issues", "Standard support", "Up to 10 users", "Basic imports"],
  },
  {
    name: "Pro",
    price: "$12",
    description: "For scaling teams and organizations",
    features: ["Everything in Free", "Advanced permissions", "Private teams", "Guest accounts", "SLA support"],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large-scale security and control",
    features: ["Everything in Pro", "SAML SSO", "SCIM provisioning", "Custom data retention", "Dedicated support"],
  },
];

export function Pricing() {
  return (
    <section className="py-32 lg:py-40 max-w-[1080px] mx-auto px-6">
      <div className="text-center mb-20">
        <h2 className="text-4xl lg:text-5xl font-medium text-foreground mb-6">
          Pricing for teams <br /> of all sizes
        </h2>
        <p className="text-lg text-secondary">
          Start for free and scale as you grow.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {PLANS.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card 
              glow={plan.popular} 
              className={plan.popular ? "border-accent/50 p-8 h-full flex flex-col" : "p-8 h-full flex flex-col"}
            >
               {plan.popular && (
                 <div className="absolute top-0 right-0 px-3 py-1 bg-accent text-white text-[10px] font-bold uppercase tracking-widest rounded-bl-xl">
                    Popular
                 </div>
               )}
               <div className="mb-8">
                  <h3 className="text-xl font-medium text-foreground mb-2">{plan.name}</h3>
                  <div className="flex items-baseline gap-1">
                     <span className="text-4xl font-light text-foreground">{plan.price}</span>
                     {plan.price !== "Custom" && <span className="text-secondary text-sm">/mo</span>}
                  </div>
                  <p className="text-sm text-secondary mt-4">{plan.description}</p>
               </div>

               <div className="space-y-4 mb-10 flex-1">
                  {plan.features.map(f => (
                    <div key={f} className="flex items-center gap-3">
                       <div className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center text-accent shrink-0">
                          <Check size={12} />
                       </div>
                       <span className="text-sm text-secondary">{f}</span>
                    </div>
                  ))}
               </div>

               <Button variant={plan.popular ? "primary" : "outline"} className="w-full">
                  {plan.name === "Enterprise" ? "Contact Sales" : "Get Started"}
               </Button>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

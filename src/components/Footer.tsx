import React from "react";
import Link from "next/link";
import { Twitter, Github, Linkedin, Slack } from "lucide-react";

const FOOTER_LINKS = [
  {
    title: "Product",
    links: ["Features", "Integrations", "Pricing", "Changelog", "Docs", "Linear Method", "Linear Agent"],
  },
  {
    title: "Resources",
    links: ["Customer Stories", "Blog", "Security", "Terms of Service", "Privacy Policy"],
  },
  {
    title: "Company",
    links: ["About Us", "Careers", "Brand", "Contact"],
  },
  {
    title: "Social",
    links: ["Twitter", "GitHub", "LinkedIn", "Slack"],
  },
];

export function Footer() {
  return (
    <footer className="py-20 border-t border-border bg-background">
      <div className="max-w-[1080px] mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-20">
          <div className="lg:col-span-1">
             <Link href="/" className="flex items-center gap-2 mb-6">
                <div className="w-6 h-6 bg-foreground rounded-[4px] flex items-center justify-center overflow-hidden">
                   <div className="w-3 h-3 border-2 border-background rounded-full" />
                </div>
                <span className="font-medium text-lg tracking-tight text-foreground">Linear</span>
             </Link>
             <p className="text-xs text-tertiary">
                The product development <br /> system for teams.
             </p>
          </div>

          {FOOTER_LINKS.map((group) => (
            <div key={group.title}>
               <h4 className="text-xs font-bold uppercase tracking-widest text-foreground mb-6">
                 {group.title}
               </h4>
               <ul className="space-y-4">
                  {group.links.map((link) => (
                    <li key={link}>
                       <Link href="#" className="text-sm text-secondary hover:text-foreground transition-colors">
                          {link}
                       </Link>
                    </li>
                  ))}
               </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-border gap-6">
           <div className="text-[10px] text-tertiary uppercase tracking-widest">
             © 2026 Linear Orbit, Inc. Built for the AI era.
           </div>
           
           <div className="flex items-center gap-6 text-secondary">
              <Twitter size={18} className="hover:text-foreground cursor-pointer transition-colors" />
              <Github size={18} className="hover:text-foreground cursor-pointer transition-colors" />
              <Linkedin size={18} className="hover:text-foreground cursor-pointer transition-colors" />
              <Slack size={18} className="hover:text-foreground cursor-pointer transition-colors" />
           </div>
        </div>
      </div>
    </footer>
  );
}

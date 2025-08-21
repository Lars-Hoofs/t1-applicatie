"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RiArrowRightLine, RiSparklingLine } from "@remixicon/react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-sidebar dark flex flex-col items-center justify-center p-8">
      <div className="max-w-2xl text-center space-y-8">
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="absolute inset-0 animate-pulse bg-sidebar-primary/20 blur-3xl rounded-full"></div>
            <RiSparklingLine className="relative text-sidebar-primary" size={80} />
          </div>
        </div>
        
        <h1 className="text-6xl font-bold bg-gradient-to-b from-sidebar-foreground to-sidebar-foreground/50 bg-clip-text text-transparent">
          Under Construction
        </h1>
        
        <p className="text-xl text-sidebar-foreground/70 leading-relaxed">
          We're building something amazing. Our new platform is coming soon with powerful features for managing agents, widgets, and analytics.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
          <Link href="/dashboard">
            <Button 
              size="lg" 
              className="gap-2 bg-gradient-to-b from-sidebar-primary to-sidebar-primary/70 hover:from-sidebar-primary/90 hover:to-sidebar-primary/60 text-sidebar-foreground shadow-[0_1px_2px_0_rgb(0_0_0/.05),inset_0_1px_0_0_rgb(255_255_255/.12)]"
            >
              Go to Dashboard
              <RiArrowRightLine size={18} />
            </Button>
          </Link>
        </div>
        
        <div className="pt-12 border-t border-sidebar-border">
          <p className="text-sm text-sidebar-foreground/50">
            Expected launch: Q1 2025
          </p>
        </div>
      </div>
    </div>
  );
}

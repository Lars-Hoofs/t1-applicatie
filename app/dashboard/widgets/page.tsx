"use client";

import { RiApps2Line, RiAddLine, RiDragMove2Line } from "@remixicon/react";
import { Button } from "@/components/ui/button";

export default function WidgetsPage() {
  const widgets = [
    { id: 1, name: "Chat Widget", type: "communication", installs: "12.5k", rating: 4.8 },
    { id: 2, name: "Analytics Dashboard", type: "analytics", installs: "8.3k", rating: 4.6 },
    { id: 3, name: "Form Builder", type: "productivity", installs: "6.7k", rating: 4.9 },
    { id: 4, name: "Calendar Sync", type: "integration", installs: "15.2k", rating: 4.7 },
    { id: 5, name: "Payment Gateway", type: "finance", installs: "9.8k", rating: 4.5 },
    { id: 6, name: "Email Composer", type: "communication", installs: "11.1k", rating: 4.8 },
  ];

  const typeColors = {
    communication: "bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400",
    analytics: "bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400",
    productivity: "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400",
    integration: "bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400",
    finance: "bg-pink-100 text-pink-700 dark:bg-pink-900/20 dark:text-pink-400",
  };

  return (
    <div className="flex-1 overflow-auto p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Widgets</h1>
            <p className="text-muted-foreground mt-2">Browse and manage your widget collection</p>
          </div>
          <Button className="gap-2">
            <RiAddLine size={18} />
            Create Widget
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {widgets.map((widget) => (
            <div key={widget.id} className="bg-card rounded-xl p-6 shadow-sm border border-border hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <RiApps2Line className="text-primary" size={24} />
                </div>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <RiDragMove2Line size={16} />
                </Button>
              </div>
              
              <h3 className="font-semibold text-card-foreground mb-2">{widget.name}</h3>
              
              <div className="flex items-center gap-2 mb-4">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${typeColors[widget.type as keyof typeof typeColors]}`}>
                  {widget.type}
                </span>
              </div>
              
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-1">
                  <span className="text-yellow-500">★</span>
                  <span className="text-card-foreground font-medium">{widget.rating}</span>
                </div>
                <span className="text-muted-foreground">{widget.installs} installs</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

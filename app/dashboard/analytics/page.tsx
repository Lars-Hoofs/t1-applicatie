"use client";

import { RiLineChartLine, RiArrowUpLine, RiArrowDownLine } from "@remixicon/react";

export default function AnalyticsPage() {
  const stats = [
    { label: "Total Agents", value: "24", change: "+12%", trend: "up" },
    { label: "Active Tasks", value: "3,456", change: "+23%", trend: "up" },
    { label: "Success Rate", value: "94.7%", change: "-2%", trend: "down" },
    { label: "API Calls", value: "1.2M", change: "+45%", trend: "up" },
  ];

  return (
    <div className="flex-1 overflow-auto p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Analytics</h1>
          <p className="text-muted-foreground mt-2">Monitor your system performance and metrics</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-card rounded-xl p-6 shadow-sm border border-border">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-muted-foreground">{stat.label}</span>
                <div className={`flex items-center gap-1 text-sm font-medium ${
                  stat.trend === 'up' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                }`}>
                  {stat.trend === 'up' ? <RiArrowUpLine size={16} /> : <RiArrowDownLine size={16} />}
                  {stat.change}
                </div>
              </div>
              <div className="text-2xl font-bold text-card-foreground">{stat.value}</div>
            </div>
          ))}
        </div>

        <div className="bg-card rounded-xl p-8 shadow-sm border border-border">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-primary/10 rounded-lg">
              <RiLineChartLine className="text-primary" size={24} />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-card-foreground">Performance Overview</h2>
              <p className="text-sm text-muted-foreground">Last 30 days</p>
            </div>
          </div>
          
          <div className="h-64 flex items-center justify-center border-2 border-dashed border-border rounded-lg">
            <p className="text-muted-foreground">Chart visualization coming soon...</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-card rounded-xl p-6 shadow-sm border border-border">
            <h3 className="font-semibold text-card-foreground mb-4">Top Performing Agents</h3>
            <div className="space-y-3">
              {["Customer Support Bot", "Data Analyst", "Code Assistant"].map((agent, index) => (
                <div key={agent} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-muted-foreground">#{index + 1}</span>
                    <span className="text-sm font-medium text-card-foreground">{agent}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">{98 - index * 2}% accuracy</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-card rounded-xl p-6 shadow-sm border border-border">
            <h3 className="font-semibold text-card-foreground mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {[
                { action: "New agent deployed", time: "2 minutes ago" },
                { action: "Widget updated", time: "15 minutes ago" },
                { action: "Analytics report generated", time: "1 hour ago" },
              ].map((activity) => (
                <div key={activity.action} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <span className="text-sm text-card-foreground">{activity.action}</span>
                  <span className="text-xs text-muted-foreground">{activity.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

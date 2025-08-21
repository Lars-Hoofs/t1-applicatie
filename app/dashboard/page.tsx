"use client";

import { useEffect, useState } from "react";
import {
  RiSunLine,
  RiMoonLine,
  RiStarLine,
  RiCupLine,
  RiFireLine,
  RiSparklingLine,
  RiRocketLine,
  RiEmotionHappyLine,
  RiRobotLine,
  RiApps2Line,
  RiLineChartLine,
  RiAddLine,
  RiArrowRightLine,
  RiCheckDoubleLine,
  RiTimeLine,
  RiFlashlightLine,
} from "@remixicon/react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

function getGreeting() {
  const hour = new Date().getHours();
  const userName = "Lars";
  
  if (hour >= 5 && hour < 12) {
    const morningGreetings = [
      { text: `Goedemorgen ${userName}!`, subtitle: "Klaar om de wereld te veroveren? 🚀", icon: RiSunLine },
      { text: `Rise and shine, ${userName}!`, subtitle: "Tijd voor koffie en code ☕", icon: RiCupLine },
      { text: `Morgen ${userName}!`, subtitle: "Laten we er een topdag van maken! ⚡", icon: RiFireLine },
      { text: `Vroege vogel ${userName}!`, subtitle: "De vroege vogel vangt de bugs 🐛", icon: RiSunLine },
      { text: `Goeiemorgen ${userName}!`, subtitle: "Ready to rock and roll? 🎸", icon: RiFireLine },
      { text: `Morning ${userName}!`, subtitle: "First coffee, then code 💻", icon: RiCupLine },
      { text: `Hey ${userName}!`, subtitle: "Nieuwe dag, nieuwe kansen! 🌅", icon: RiSunLine },
      { text: `Wakker ${userName}?`, subtitle: "Time to make magic happen ✨", icon: RiSparklingLine },
      { text: `Hallo ${userName}!`, subtitle: "Let's build something awesome! 🔨", icon: RiRocketLine },
      { text: `Goedemorgen ${userName}!`, subtitle: "De AI's wachten op je! 🤖", icon: RiFireLine },
      { text: `Morning sunshine!`, subtitle: "${userName}, tijd om te shinen! ☀️", icon: RiSunLine },
      { text: `Opstaan ${userName}!`, subtitle: "Adventure awaits! 🗺️", icon: RiRocketLine },
      { text: `Good morning ${userName}!`, subtitle: "Let's crush those goals! 💯", icon: RiFireLine },
      { text: `Hé ${userName}!`, subtitle: "Koffie staat klaar (virtueel dan) ☕", icon: RiCupLine },
      { text: `Morgen kampioen!`, subtitle: "${userName}, vandaag wordt jouw dag! 🏆", icon: RiSunLine },
      { text: `Wake up ${userName}!`, subtitle: "Time to innovate! 💡", icon: RiSparklingLine },
      { text: `Goedemorgen ${userName}!`, subtitle: "Ready, set, code! 🏁", icon: RiRocketLine },
      { text: `Morning ${userName}!`, subtitle: "Let's make today count! 📈", icon: RiFireLine },
      { text: `Hey early bird!`, subtitle: "${userName}, beat the competition! 🥇", icon: RiSunLine },
      { text: `Goede morgen ${userName}!`, subtitle: "Tijd voor actie! 🎬", icon: RiEmotionHappyLine },
    ];
    return morningGreetings[Math.floor(Math.random() * morningGreetings.length)];
  } else if (hour >= 12 && hour < 18) {
    const afternoonGreetings = [
      { text: `Goedemiddag ${userName}!`, subtitle: "Productief bezig vandaag? 💪", icon: RiSparklingLine },
      { text: `Hey ${userName}!`, subtitle: "De middag vliegt voorbij! 🎯", icon: RiRocketLine },
      { text: `Hallo ${userName}!`, subtitle: "Hoop dat je dag lekker loopt! ✨", icon: RiEmotionHappyLine },
      { text: `Middag ${userName}!`, subtitle: "Nog energie over? Let's go! 🔋", icon: RiFireLine },
      { text: `Afternoon ${userName}!`, subtitle: "Halfway there, keep pushing! 🏃", icon: RiRocketLine },
      { text: `Hey daar ${userName}!`, subtitle: "Lunch gehad? Back to business! 🍔", icon: RiSparklingLine },
      { text: `${userName}, still going strong?`, subtitle: "You've got this! 💪", icon: RiFireLine },
      { text: `Goedemiddag ${userName}!`, subtitle: "De zon schijnt (ergens) ☀️", icon: RiSunLine },
      { text: `Hé ${userName}!`, subtitle: "Afternoon grind mode: ON 🎮", icon: RiRocketLine },
      { text: `Middag ${userName}!`, subtitle: "Keep that momentum going! 🚂", icon: RiSparklingLine },
      { text: `Hello ${userName}!`, subtitle: "Crushing it this afternoon? 🔥", icon: RiFireLine },
      { text: `${userName}!`, subtitle: "Power through die middagdip! 💊", icon: RiEmotionHappyLine },
      { text: `Afternoon warrior!`, subtitle: "${userName}, stay focused! 🎯", icon: RiRocketLine },
      { text: `Hey ${userName}!`, subtitle: "Tijd voor die tweede wind! 🌬️", icon: RiSparklingLine },
      { text: `Goedemiddag ${userName}!`, subtitle: "Making progress? 📊", icon: RiFireLine },
      { text: `${userName}, hey!`, subtitle: "De dag is nog niet voorbij! ⏰", icon: RiSunLine },
      { text: `Middag ${userName}!`, subtitle: "Keep coding, keep growing! 🌱", icon: RiRocketLine },
      { text: `Afternoon ${userName}!`, subtitle: "You're doing great! 🌟", icon: RiEmotionHappyLine },
      { text: `Hey ${userName}!`, subtitle: "Let's finish strong! 🏁", icon: RiFireLine },
      { text: `${userName}!`, subtitle: "Nog een paar uurtjes! 💼", icon: RiSparklingLine },
    ];
    return afternoonGreetings[Math.floor(Math.random() * afternoonGreetings.length)];
  } else if (hour >= 18 && hour < 22) {
    const eveningGreetings = [
      { text: `Goedenavond ${userName}!`, subtitle: "Tijd om te ontspannen? 🌙", icon: RiMoonLine },
      { text: `Hey ${userName}!`, subtitle: "Nog even doorbuffelen of Netflix? 📺", icon: RiStarLine },
      { text: `Avond ${userName}!`, subtitle: "Je hebt het verdiend vandaag! 🌟", icon: RiMoonLine },
      { text: `Evening ${userName}!`, subtitle: "What a day, right? 😮‍💨", icon: RiStarLine },
      { text: `${userName}, goedenavond!`, subtitle: "Pizza time? 🍕", icon: RiMoonLine },
      { text: `Hey ${userName}!`, subtitle: "Tijd voor een biertje? 🍺", icon: RiStarLine },
      { text: `Avond ${userName}!`, subtitle: "Sunset coding sessions hit different 🌅", icon: RiMoonLine },
      { text: `Good evening ${userName}!`, subtitle: "Wind down or power up? ⚡", icon: RiStarLine },
      { text: `${userName}!`, subtitle: "Couch calling your name? 🛋️", icon: RiMoonLine },
      { text: `Goedenavond ${userName}!`, subtitle: "Productieve dag gehad? 📈", icon: RiStarLine },
      { text: `Evening ${userName}!`, subtitle: "Golden hour for golden code ✨", icon: RiMoonLine },
      { text: `Hey ${userName}!`, subtitle: "Dinner break of doorwerken? 🍝", icon: RiStarLine },
      { text: `${userName}, hey!`, subtitle: "De avond is nog jong! 🌃", icon: RiMoonLine },
      { text: `Avond ${userName}!`, subtitle: "Relax, you've earned it! 🏖️", icon: RiStarLine },
      { text: `Good evening ${userName}!`, subtitle: "Side project time? 🚀", icon: RiMoonLine },
      { text: `${userName}!`, subtitle: "Gaming of coding vanavond? 🎮", icon: RiStarLine },
      { text: `Goedenavond ${userName}!`, subtitle: "Time flies when coding! ⏰", icon: RiMoonLine },
      { text: `Evening ${userName}!`, subtitle: "Laatste sprint van de dag? 🏃", icon: RiStarLine },
      { text: `Hey ${userName}!`, subtitle: "Avondeten kan wachten! 💻", icon: RiMoonLine },
      { text: `${userName}, goedenavond!`, subtitle: "Nog één bugfix... 🐛", icon: RiStarLine },
    ];
    return eveningGreetings[Math.floor(Math.random() * eveningGreetings.length)];
  } else {
    const nightGreetings = [
      { text: `${userName}, nog wakker?`, subtitle: "Nachtbrakers unite! 🦉", icon: RiMoonLine },
      { text: `Hey ${userName}!`, subtitle: "Burning the midnight oil? 🔥", icon: RiStarLine },
      { text: `${userName}!`, subtitle: "Team no sleep? Let's go! 💫", icon: RiMoonLine },
      { text: `Night owl ${userName}!`, subtitle: "Best code happens at night! 🌙", icon: RiStarLine },
      { text: `${userName}, seriously?`, subtitle: "Sleep is for the weak! 💪", icon: RiMoonLine },
      { text: `Insomnia ${userName}?`, subtitle: "Might as well code! 👨‍💻", icon: RiStarLine },
      { text: `${userName}!`, subtitle: "3AM debugging session? 🐛", icon: RiMoonLine },
      { text: `Hey night warrior!`, subtitle: "${userName}, coffee of Red Bull? ☕", icon: RiStarLine },
      { text: `${userName}, nog steeds hier?`, subtitle: "Dedication level: 100 💯", icon: RiMoonLine },
      { text: `Late night ${userName}!`, subtitle: "When inspiration strikes! 💡", icon: RiStarLine },
      { text: `${userName}!`, subtitle: "Vampires code better 🧛", icon: RiMoonLine },
      { text: `Midnight ${userName}!`, subtitle: "The matrix has you... 🔴", icon: RiStarLine },
      { text: `Hey ${userName}!`, subtitle: "Deadline tomorrow? 😅", icon: RiMoonLine },
      { text: `${userName}, wow!`, subtitle: "24/7 grindset! 🔥", icon: RiStarLine },
      { text: `Night shift ${userName}!`, subtitle: "While others sleep, we build! 🏗️", icon: RiMoonLine },
      { text: `${userName}!`, subtitle: "Counting bugs instead of sheep? 🐑", icon: RiStarLine },
      { text: `Hey ${userName}!`, subtitle: "The night is dark and full of code 🌑", icon: RiMoonLine },
      { text: `${userName}, legend!`, subtitle: "Sleep? Never heard of it! 😴", icon: RiStarLine },
      { text: `Midnight coder!`, subtitle: "${userName}, you're unstoppable! 🚀", icon: RiMoonLine },
      { text: `${userName}!`, subtitle: "Tomorrow's problem, tonight's solution! 🧩", icon: RiStarLine },
    ];
    return nightGreetings[Math.floor(Math.random() * nightGreetings.length)];
  }
}

export default function DashboardPage() {
  const [mounted, setMounted] = useState(false);
  const [greeting, setGreeting] = useState<any>(null);
  const [currentTime, setCurrentTime] = useState<Date | null>(null);
  
  useEffect(() => {
    setMounted(true);
    setGreeting(getGreeting());
    setCurrentTime(new Date());
    
    const timer = setInterval(() => {
      setCurrentTime(new Date());
      setGreeting(getGreeting());
    }, 60000);
    
    return () => clearInterval(timer);
  }, []);
  
  if (!mounted) {
    return <div className="flex-1 p-8" />;
  }
  
  const Icon = greeting?.icon || RiSunLine;
  
  const stats = [
    { label: "Active Agents", value: "12", change: "+2", icon: RiRobotLine, color: "text-green-600 dark:text-green-400" },
    { label: "Running Tasks", value: "47", change: "+8", icon: RiCheckDoubleLine, color: "text-blue-600 dark:text-blue-400" },
    { label: "Widgets Active", value: "23", change: "+5", icon: RiApps2Line, color: "text-purple-600 dark:text-purple-400" },
    { label: "Response Time", value: "1.2s", change: "-0.3s", icon: RiTimeLine, color: "text-orange-600 dark:text-orange-400" },
  ];
  
  const quickActions = [
    { title: "Deploy Agent", description: "Launch a new AI agent", icon: RiRobotLine, href: "/dashboard/agents" },
    { title: "Create Widget", description: "Build custom widgets", icon: RiApps2Line, href: "/dashboard/widgets" },
    { title: "View Analytics", description: "Check performance metrics", icon: RiLineChartLine, href: "/dashboard/analytics" },
    { title: "Start Chat", description: "Open AI assistant", icon: RiFlashlightLine, href: "/dashboard/chat" },
  ];
  
  const recentActivity = [
    { action: "Agent deployed", detail: "Customer Support Bot v2.1", time: "2 minutes ago", type: "success" },
    { action: "Widget updated", detail: "Analytics Dashboard", time: "15 minutes ago", type: "info" },
    { action: "Task completed", detail: "Data processing batch #47", time: "1 hour ago", type: "success" },
    { action: "Alert triggered", detail: "High API usage detected", time: "2 hours ago", type: "warning" },
  ];
  
  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-7xl mx-auto p-8 space-y-8">
        {/* Greeting Section */}
        <div className="flex items-center gap-4">
          <div className="p-4 bg-gradient-to-b from-sidebar-primary/20 to-sidebar-primary/10 rounded-2xl">
            <Icon className="text-sidebar-primary" size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              {greeting?.text}
            </h1>
            <p className="text-lg text-muted-foreground mt-1">
              {greeting?.subtitle}
            </p>
            {currentTime && (
              <p className="text-sm text-muted-foreground/70 mt-2" suppressHydrationWarning>
                {currentTime.toLocaleDateString('nl-NL', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            )}
          </div>
        </div>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-card rounded-xl p-6 shadow-sm border border-border">
              <div className="flex items-center justify-between mb-4">
                <stat.icon className={`${stat.color} opacity-80`} size={24} />
                <span className="text-sm font-medium text-green-600 dark:text-green-400">
                  {stat.change}
                </span>
              </div>
              <div className="text-2xl font-bold text-card-foreground">{stat.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
        
        {/* Quick Actions */}
        <div>
          <h2 className="text-xl font-semibold text-foreground mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action) => (
              <Link key={action.title} href={action.href}>
                <Button
                  variant="outline"
                  className="w-full h-auto p-6 flex flex-col items-center gap-3 hover:shadow-md transition-all hover:scale-105"
                >
                  <action.icon className="text-primary" size={24} />
                  <div className="text-center">
                    <div className="font-semibold">{action.title}</div>
                    <div className="text-xs text-muted-foreground mt-1">{action.description}</div>
                  </div>
                </Button>
              </Link>
            ))}
          </div>
        </div>
        
        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <div className="bg-card rounded-xl p-6 shadow-sm border border-border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-card-foreground">Recent Activity</h3>
              <Button variant="ghost" size="sm">
                View all
                <RiArrowRightLine className="ml-2" size={16} />
              </Button>
            </div>
            <div className="space-y-3">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                  <div className={`w-2 h-2 rounded-full mt-1.5 ${
                    activity.type === 'success' ? 'bg-green-500' :
                    activity.type === 'warning' ? 'bg-yellow-500' :
                    'bg-blue-500'
                  }`} />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-card-foreground">{activity.action}</span>
                      <span className="text-xs text-muted-foreground">{activity.time}</span>
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">{activity.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Performance Overview */}
          <div className="bg-card rounded-xl p-6 shadow-sm border border-border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-card-foreground">Performance Overview</h3>
              <Link href="/dashboard/analytics">
                <Button variant="ghost" size="sm">
                  Details
                  <RiArrowRightLine className="ml-2" size={16} />
                </Button>
              </Link>
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">CPU Usage</span>
                  <span className="text-sm font-medium">45%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: '45%' }} />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Memory</span>
                  <span className="text-sm font-medium">67%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: '67%' }} />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">API Calls</span>
                  <span className="text-sm font-medium">89%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '89%' }} />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Success Rate</span>
                  <span className="text-sm font-medium">94%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '94%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

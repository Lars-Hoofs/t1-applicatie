"use client";

import { RiAddLine, RiRobotLine, RiCodeLine, RiCustomerService2Line, RiPencilLine, RiDatabase2Line } from "@remixicon/react";

export default function AgentsPage() {
  const agents = [
    { 
      id: "create", 
      name: "Create Agent", 
      icon: RiAddLine,
      bgColor: "bg-gradient-to-br from-purple-500 to-purple-600",
      hoverColor: "hover:from-purple-600 hover:to-purple-700",
      isCreateButton: true
    },
    { 
      id: 1, 
      name: "Bonsai Media", 
      icon: RiCustomerService2Line,
      bgColor: "bg-gradient-to-br from-blue-500 to-blue-600",
      hoverColor: "hover:from-blue-600 hover:to-blue-700"
    },
    { 
      id: 2, 
      name: "Nova Retail", 
      icon: RiDatabase2Line,
      bgColor: "bg-gradient-to-br from-green-500 to-green-600",
      hoverColor: "hover:from-green-600 hover:to-green-700"
    },
    { 
      id: 3, 
      name: "Delta Logistics", 
      icon: RiPencilLine,
      bgColor: "bg-gradient-to-br from-orange-500 to-orange-600",
      hoverColor: "hover:from-orange-600 hover:to-orange-700"
    },
    { 
      id: 4, 
      name: "Orion Finance", 
      icon: RiCodeLine,
      bgColor: "bg-gradient-to-br from-pink-500 to-pink-600",
      hoverColor: "hover:from-pink-600 hover:to-pink-700"
    },
    { 
      id: 5, 
      name: "Pixel Studio", 
      icon: RiRobotLine,
      bgColor: "bg-gradient-to-br from-teal-500 to-teal-600",
      hoverColor: "hover:from-teal-600 hover:to-teal-700"
    },
    { 
      id: 6, 
      name: "Terra Foods", 
      icon: RiRobotLine,
      bgColor: "bg-gradient-to-br from-red-500 to-red-600",
      hoverColor: "hover:from-red-600 hover:to-red-700"
    },
    { 
      id: 7, 
      name: "Helios Energy", 
      icon: RiRobotLine,
      bgColor: "bg-gradient-to-br from-indigo-500 to-indigo-600",
      hoverColor: "hover:from-indigo-600 hover:to-indigo-700"
    },
    { 
      id: 8, 
      name: "Atlas Travel", 
      icon: RiRobotLine,
      bgColor: "bg-gradient-to-br from-yellow-500 to-yellow-600",
      hoverColor: "hover:from-yellow-600 hover:to-yellow-700"
    },
    { 
      id: 9, 
      name: "Nimbus Tech", 
      icon: RiRobotLine,
      bgColor: "bg-gradient-to-br from-cyan-500 to-cyan-600",
      hoverColor: "hover:from-cyan-600 hover:to-cyan-700"
    }
  ];

  return (
    <div className="flex-1 overflow-auto p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Agents</h1>
          <p className="text-muted-foreground mt-2">Manage your widget chatbots (company-specific)</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {agents.map((agent) => (
            <button
              key={agent.id}
              className={`
                relative group
                ${agent.bgColor} ${agent.hoverColor}
                rounded-2xl p-8 
                shadow-lg hover:shadow-2xl
                transform transition-all duration-300 hover:scale-105
                cursor-pointer
                overflow-hidden
                min-h-[180px]
                flex flex-col items-center justify-center
                text-white
                ${agent.isCreateButton ? 'border-2 border-white/20 border-dashed' : ''}
              `}
              onClick={() => {
                if (agent.isCreateButton) {
                  console.log('Create new agent');
                } else {
                  console.log(`Open agent: ${agent.name}`);
                }
              }}
            >
              {/* Background decoration */}
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Icon */}
              <agent.icon 
                size={agent.isCreateButton ? 40 : 32} 
                className="mb-3 text-white/90 group-hover:text-white transition-colors"
              />
              
              {/* Name */}
              <span className="font-semibold text-lg text-center text-white/95 group-hover:text-white transition-colors">
                {agent.name}
              </span>
              
              {/* Create agent specific text */}
              {agent.isCreateButton && (
                <span className="text-xs mt-2 text-white/70 group-hover:text-white/90 transition-colors">
                  Click to add new
                </span>
              )}
              
              {/* Decorative corner element */}
              <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-white/10 rounded-full blur-xl group-hover:w-20 group-hover:h-20 transition-all duration-300" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

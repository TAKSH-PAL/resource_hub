"use client"

import { Button } from "@/components/ui/button"
import { Home, Zap, Users, List } from "lucide-react"

interface BottomNavigationProps {
  currentSection: string
  onSectionChange: (section: string) => void
}

export function BottomNavigation({ currentSection, onSectionChange }: BottomNavigationProps) {
  const sections = [
    { id: "home", label: "Home", icon: Home },
    { id: "shorts", label: "Shorts", icon: Zap },
    { id: "subscriptions", label: "Subscriptions", icon: Users },
    { id: "playlists", label: "Playlists", icon: List },
  ]

  return (
    <div className="fixed bottom-0 left-0 right-0 glass border-t border-border z-50 h-14">
      <div className="flex items-center justify-around px-2 py-1 h-full">
        {sections.map((section) => (
          <Button
            key={section.id}
            variant="ghost"
            onClick={() => onSectionChange(section.id)}
            className={`flex flex-col items-center space-y-0.5 h-auto py-1 px-3 glass ${
              currentSection === section.id ? "text-primary" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <section.icon className={`w-4 h-4 ${currentSection === section.id ? "text-primary" : ""}`} />
            <span className={`text-xs ${currentSection === section.id ? "text-primary font-medium" : ""}`}>
              {section.label}
            </span>
          </Button>
        ))}
      </div>
    </div>
  )
}

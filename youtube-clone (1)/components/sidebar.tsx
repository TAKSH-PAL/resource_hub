"use client"

import { Button } from "@/components/ui/button"
import { MoreHorizontal, Play, Music, BookOpen, Menu, Download, History, List } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useState } from "react"

interface SidebarProps {
  currentCategory: string
  onCategoryChange: (category: string) => void
  currentPage: string
  onPageChange: (page: string) => void
}

export function Sidebar({ currentCategory, onCategoryChange, currentPage, onPageChange }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)

  const categoryItems = [
    { id: "videos", icon: Play, label: "Videos" },
    { id: "music", icon: Music, label: "Music" },
    { id: "guides", icon: BookOpen, label: "Guides" },
  ]

  const libraryItems = [
    { id: "downloads", icon: Download, label: "Downloads", onClick: () => onPageChange("downloads") },
    { id: "history", icon: History, label: "History", onClick: () => onPageChange("history") },
    { id: "playlists", icon: List, label: "Playlists", onClick: () => onPageChange("playlists") },
  ]

  return (
    <div
      className={`${isCollapsed ? "w-16" : "w-64"} glass border-r border-sidebar-border flex flex-col transition-all duration-300 relative`}
    >
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setIsCollapsed(!isCollapsed)}
        className={`absolute top-4 ${isCollapsed ? "-right-4" : "-right-4"} z-10 w-8 h-8 p-0 glass-card rounded-full shadow-lg`}
      >
        <Menu className="w-4 h-4" />
      </Button>

      <div className="p-4 pt-8">
        <div className="flex items-center justify-between mb-3">
          {!isCollapsed && <h3 className="text-sm font-semibold text-sidebar-foreground">Categories</h3>}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 glass">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="glass-card">
              {categoryItems.map((item) => (
                <DropdownMenuItem
                  key={item.id}
                  onClick={() => {
                    onCategoryChange(item.id)
                    onPageChange("home")
                  }}
                  className={currentCategory === item.id ? "bg-accent" : ""}
                >
                  <item.icon className="w-4 h-4 mr-2" />
                  {item.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="space-y-1">
          {categoryItems.map((item) => (
            <Button
              key={item.id}
              variant={currentCategory === item.id && currentPage === "home" ? "default" : "ghost"}
              className={`w-full ${isCollapsed ? "justify-center px-2" : "justify-start"} glass ${
                currentCategory === item.id && currentPage === "home"
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent"
              }`}
              onClick={() => {
                onCategoryChange(item.id)
                onPageChange("home")
              }}
              title={isCollapsed ? item.label : undefined}
            >
              <item.icon className={`w-4 h-4 ${!isCollapsed ? "mr-3" : ""}`} />
              {!isCollapsed && item.label}
            </Button>
          ))}
        </div>
      </div>

      <div className="border-t border-sidebar-border my-2"></div>

      <div className="p-4 space-y-2">
        {!isCollapsed && <h3 className="text-sm font-semibold text-sidebar-foreground mb-3">Library</h3>}
        {libraryItems.map((item) => (
          <Button
            key={item.id}
            variant={currentPage === item.id ? "default" : "ghost"}
            className={`w-full ${isCollapsed ? "justify-center px-2" : "justify-start"} glass ${
              currentPage === item.id
                ? "bg-sidebar-primary text-sidebar-primary-foreground"
                : "text-sidebar-foreground hover:bg-sidebar-accent"
            }`}
            onClick={item.onClick}
            title={isCollapsed ? item.label : undefined}
          >
            <item.icon className={`w-5 h-5 ${!isCollapsed ? "mr-3" : ""}`} />
            {!isCollapsed && item.label}
          </Button>
        ))}
      </div>
    </div>
  )
}

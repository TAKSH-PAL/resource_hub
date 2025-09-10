"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { History, Play, Trash2, Clock, Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { useState } from "react"

interface HistoryVideo {
  id: string
  title: string
  channel: string
  thumbnail: string
  duration: string
  watchedAt: string
  watchProgress: number
}

export function HistoryPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [history] = useState<HistoryVideo[]>([
    {
      id: "1",
      title: "Amazing Nature Documentary - Wildlife in 4K",
      channel: "Nature Channel",
      thumbnail: "/nature-documentary.png",
      duration: "45:32",
      watchedAt: "2024-01-15T14:30:00Z",
      watchProgress: 75,
    },
    {
      id: "2",
      title: "How to Cook Perfect Pasta - Italian Cooking Tutorial",
      channel: "Chef's Kitchen",
      thumbnail: "/cooking-pasta-tutorial.jpg",
      duration: "12:45",
      watchedAt: "2024-01-15T10:15:00Z",
      watchProgress: 100,
    },
    {
      id: "3",
      title: "Latest Smartphone Review - Tech Analysis 2024",
      channel: "Tech Reviews",
      thumbnail: "/smartphone-review-tech.jpg",
      duration: "18:20",
      watchedAt: "2024-01-14T16:45:00Z",
      watchProgress: 45,
    },
    {
      id: "4",
      title: "Tokyo Travel Vlog - Amazing Street Food",
      channel: "Travel Vlogger",
      thumbnail: "/tokyo-travel-vlog.png",
      duration: "22:15",
      watchedAt: "2024-01-14T09:20:00Z",
      watchProgress: 90,
    },
  ])

  const filteredHistory = history.filter(
    (video) =>
      video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      video.channel.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const formatWatchTime = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))

    if (diffInHours < 1) return "Just now"
    if (diffInHours < 24) return `${diffInHours} hours ago`
    const diffInDays = Math.floor(diffInHours / 24)
    if (diffInDays === 1) return "Yesterday"
    return `${diffInDays} days ago`
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-balance">Watch History</h1>
          <p className="text-muted-foreground">Your recently watched videos</p>
        </div>
        <Button variant="outline" className="glass bg-transparent">
          <Trash2 className="w-4 h-4 mr-2" />
          Clear All
        </Button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search your history..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 glass"
        />
      </div>

      {filteredHistory.length === 0 ? (
        <Card className="glass-card">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <History className="w-12 h-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">{searchQuery ? "No results found" : "No watch history"}</h3>
            <p className="text-muted-foreground text-center">
              {searchQuery ? "Try a different search term" : "Videos you watch will appear here"}
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredHistory.map((video) => (
            <Card key={video.id} className="glass-card hover:shadow-lg transition-all duration-200">
              <CardContent className="p-4">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <img
                      src={video.thumbnail || "/placeholder.svg"}
                      alt={video.title}
                      className="w-32 h-20 object-cover rounded-lg"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Button size="sm" variant="secondary" className="glass">
                        <Play className="w-4 h-4" />
                      </Button>
                    </div>
                    {/* Progress bar */}
                    <div className="absolute bottom-1 left-1 right-1 h-1 bg-black/30 rounded-full">
                      <div className="h-full bg-primary rounded-full" style={{ width: `${video.watchProgress}%` }} />
                    </div>
                  </div>

                  <div className="flex-1 space-y-2">
                    <h3 className="font-semibold text-balance line-clamp-2">{video.title}</h3>
                    <p className="text-sm text-muted-foreground">{video.channel}</p>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span>{video.duration}</span>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{formatWatchTime(video.watchedAt)}</span>
                      </div>
                      {video.watchProgress === 100 ? (
                        <Badge variant="secondary" className="glass">
                          Completed
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="glass">
                          {video.watchProgress}% watched
                        </Badge>
                      )}
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    className="glass text-destructive hover:text-destructive bg-transparent"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Download, Play, Trash2, FolderOpen, HardDrive } from "lucide-react"
import { useState } from "react"

interface DownloadedVideo {
  id: string
  title: string
  channel: string
  thumbnail: string
  duration: string
  size: string
  downloadDate: string
  quality: string
}

export function DownloadPage() {
  const [downloads] = useState<DownloadedVideo[]>([
    {
      id: "1",
      title: "Amazing Nature Documentary - Wildlife in 4K",
      channel: "Nature Channel",
      thumbnail: "/nature-documentary.png",
      duration: "45:32",
      size: "2.1 GB",
      downloadDate: "2024-01-15",
      quality: "4K",
    },
    {
      id: "2",
      title: "How to Cook Perfect Pasta - Italian Cooking Tutorial",
      channel: "Chef's Kitchen",
      thumbnail: "/cooking-pasta-tutorial.jpg",
      duration: "12:45",
      size: "450 MB",
      downloadDate: "2024-01-14",
      quality: "1080p",
    },
    {
      id: "3",
      title: "Latest Smartphone Review - Tech Analysis 2024",
      channel: "Tech Reviews",
      thumbnail: "/smartphone-review-tech.jpg",
      duration: "18:20",
      size: "720 MB",
      downloadDate: "2024-01-13",
      quality: "1080p",
    },
  ])

  const totalSize = downloads.reduce((acc, video) => {
    const size = Number.parseFloat(video.size.replace(/[^\d.]/g, ""))
    const unit = video.size.includes("GB") ? 1024 : 1
    return acc + size * unit
  }, 0)

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-balance">Downloads</h1>
          <p className="text-muted-foreground">Access your offline videos</p>
        </div>
        <div className="glass-card rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <HardDrive className="w-5 h-5 text-primary" />
            <div>
              <p className="text-sm font-medium">{totalSize.toFixed(1)} MB used</p>
              <p className="text-xs text-muted-foreground">{downloads.length} videos</p>
            </div>
          </div>
        </div>
      </div>

      {downloads.length === 0 ? (
        <Card className="glass-card">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Download className="w-12 h-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No downloads yet</h3>
            <p className="text-muted-foreground text-center">Download videos to watch them offline</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {downloads.map((video) => (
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
                  </div>

                  <div className="flex-1 space-y-2">
                    <h3 className="font-semibold text-balance line-clamp-2">{video.title}</h3>
                    <p className="text-sm text-muted-foreground">{video.channel}</p>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span>{video.duration}</span>
                      <span>{video.size}</span>
                      <Badge variant="secondary" className="glass">
                        {video.quality}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Downloaded on {new Date(video.downloadDate).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="flex flex-col space-y-2">
                    <Button variant="outline" size="sm" className="glass bg-transparent">
                      <FolderOpen className="w-4 h-4 mr-2" />
                      Open
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="glass text-destructive hover:text-destructive bg-transparent"
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

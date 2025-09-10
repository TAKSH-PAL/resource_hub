"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Play, Pause, Volume2, VolumeX, Maximize, ArrowLeft, ThumbsUp, ThumbsDown, Share, Download } from "lucide-react"

interface VideoPlayerProps {
  video: any
  onBack: () => void
}

export function VideoPlayer({ video, onBack }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [progress, setProgress] = useState([0])
  const [volume, setVolume] = useState([50])
  const videoRef = useRef<HTMLVideoElement>(null)

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  return (
    <div className="space-y-4">
      <Button variant="ghost" onClick={onBack} className="mb-4 glass">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to videos
      </Button>

      <Card className="overflow-hidden glass-card">
        <div className="relative aspect-video bg-black">
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            poster="/video-thumbnail.png"
            onTimeUpdate={(e) => {
              const video = e.target as HTMLVideoElement
              const progress = (video.currentTime / video.duration) * 100
              setProgress([progress])
            }}
          >
            <source src="/sample-video.mp4" type="video/mp4" />
          </video>

          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-4 backdrop-blur-sm">
            <div className="space-y-2">
              <Slider value={progress} onValueChange={setProgress} max={100} step={1} className="w-full" />

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="sm" onClick={togglePlay} className="text-white hover:bg-white/20">
                    {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  </Button>

                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm" onClick={toggleMute} className="text-white hover:bg-white/20">
                      {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </Button>
                    <Slider value={volume} onValueChange={setVolume} max={100} step={1} className="w-20" />
                  </div>

                  <span className="text-white text-sm">0:00 / 10:30</span>
                </div>

                <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                  <Maximize className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Video Info */}
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-2 text-balance">
            {video?.title || "Sample Video Title"}
          </h1>
          <div className="flex items-center justify-between">
            <div className="text-muted-foreground">1.2M views • 2 days ago</div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" className="glass bg-transparent">
                <ThumbsUp className="w-4 h-4 mr-2" />
                12K
              </Button>
              <Button variant="outline" size="sm" className="glass bg-transparent">
                <ThumbsDown className="w-4 h-4 mr-2" />
                234
              </Button>
              <Button variant="outline" size="sm" className="glass bg-transparent">
                <Share className="w-4 h-4 mr-2" />
                Share
              </Button>
              <Button variant="outline" size="sm" className="glass bg-transparent">
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
            </div>
          </div>
        </div>

        <Card className="p-4 glass-card">
          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 rounded-full bg-primary"></div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-1">
                <h3 className="font-semibold text-card-foreground">Channel Name</h3>
                <span className="text-sm text-muted-foreground">1.5M subscribers</span>
              </div>
              <p className="text-sm text-card-foreground mb-3">
                This is a sample video description. It contains information about the video content, creator details,
                and other relevant information that viewers might find useful.
              </p>
              <Button variant="default" size="sm">
                Subscribe
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

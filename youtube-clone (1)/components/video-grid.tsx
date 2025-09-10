"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Play, Clock, Eye, Music, BookOpen, MoreVertical, Download, Plus, List } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface VideoGridProps {
  section: string
  category: string
  onVideoSelect: (video: any) => void
  isRecommendations?: boolean
}

// Mock data for different content types
const mockContent = {
  videos: [
    {
      id: 1,
      title: "Amazing Nature Documentary",
      thumbnail: "/nature-documentary.png",
      duration: "15:30",
      views: "1.2M",
      uploadTime: "2 days ago",
      channel: "Nature Explorer",
      channelAvatar: "/nature-channel-avatar.jpg",
    },
    {
      id: 2,
      title: "Cooking Tutorial: Perfect Pasta",
      thumbnail: "/cooking-pasta-tutorial.jpg",
      duration: "8:45",
      views: "856K",
      uploadTime: "1 week ago",
      channel: "Chef's Kitchen",
      channelAvatar: "/chef-avatar.png",
    },
    {
      id: 3,
      title: "Tech Review: Latest Smartphone",
      thumbnail: "/smartphone-review-tech.jpg",
      duration: "12:20",
      views: "2.1M",
      uploadTime: "3 days ago",
      channel: "Tech Insider",
      channelAvatar: "/tech-reviewer-avatar.png",
    },
    {
      id: 4,
      title: "Travel Vlog: Tokyo Adventure",
      thumbnail: "/tokyo-travel-vlog.png",
      duration: "22:15",
      views: "945K",
      uploadTime: "5 days ago",
      channel: "Wanderlust",
      channelAvatar: "/travel-vlogger-avatar.png",
    },
    {
      id: 5,
      title: "Fitness Workout: Full Body",
      thumbnail: "/fitness-workout.png",
      duration: "18:30",
      views: "678K",
      uploadTime: "1 day ago",
      channel: "FitLife",
      channelAvatar: "/fitness-trainer-avatar.png",
    },
    {
      id: 6,
      title: "DIY Home Improvement",
      thumbnail: "/diy-home-improvement.jpg",
      duration: "14:45",
      views: "432K",
      uploadTime: "4 days ago",
      channel: "Home Maker",
      channelAvatar: "/diy-creator-avatar.jpg",
    },
  ],
  music: [
    {
      id: 7,
      title: "Chill Lo-Fi Beats",
      thumbnail: "/lofi-music-beats-chill.jpg",
      duration: "45:00",
      views: "3.2M",
      uploadTime: "1 week ago",
      channel: "Lo-Fi Central",
      channelAvatar: "/music-producer-avatar.png",
      type: "music",
    },
    {
      id: 8,
      title: "Epic Orchestral Music",
      thumbnail: "/orchestral-epic-music.jpg",
      duration: "6:30",
      views: "1.8M",
      uploadTime: "3 days ago",
      channel: "Epic Sounds",
      channelAvatar: "/orchestral-composer-avatar.jpg",
      type: "music",
    },
    {
      id: 9,
      title: "Jazz Piano Collection",
      thumbnail: "/jazz-piano-music.jpg",
      duration: "32:15",
      views: "892K",
      uploadTime: "2 weeks ago",
      channel: "Jazz Corner",
      channelAvatar: "/jazz-musician-avatar.jpg",
      type: "music",
    },
  ],
  guides: [
    {
      id: 10,
      title: "Complete Guide to Web Development",
      thumbnail: "/web-development-coding-guide.jpg",
      duration: "35:20",
      views: "2.5M",
      uploadTime: "1 month ago",
      channel: "Code Academy",
      channelAvatar: "/coding-instructor-avatar.jpg",
      type: "guide",
    },
    {
      id: 11,
      title: "Photography Basics for Beginners",
      thumbnail: "/photography-tutorial-camera.jpg",
      duration: "28:45",
      views: "1.4M",
      uploadTime: "2 weeks ago",
      channel: "Photo Pro",
      channelAvatar: "/photographer-avatar.png",
      type: "guide",
    },
    {
      id: 12,
      title: "Personal Finance 101",
      thumbnail: "/personal-finance-money-guide.jpg",
      duration: "42:10",
      views: "987K",
      uploadTime: "1 week ago",
      channel: "Money Matters",
      channelAvatar: "/finance-advisor-avatar.jpg",
      type: "guide",
    },
  ],
}

const shortsContent = [
  {
    id: 13,
    title: "Quick Cooking Tip",
    thumbnail: "/cooking-tip-short-vertical.jpg",
    duration: "0:45",
    views: "2.3M",
    uploadTime: "1 day ago",
    channel: "Quick Chef",
    isShort: true,
  },
  {
    id: 14,
    title: "Life Hack: Organization",
    thumbnail: "/organization-life-hack-vertical.jpg",
    duration: "0:30",
    views: "1.8M",
    uploadTime: "2 days ago",
    channel: "Life Hacks",
    isShort: true,
  },
  {
    id: 15,
    title: "Funny Pet Moment",
    thumbnail: "/funny-pet-cat-dog-vertical.jpg",
    duration: "0:25",
    views: "5.1M",
    uploadTime: "3 hours ago",
    channel: "Pet Comedy",
    isShort: true,
  },
]

const playlistContent = [
  {
    id: 16,
    title: "My Favorite Cooking Videos",
    thumbnail: "/cooking-playlist-thumb.jpg",
    videoCount: 12,
    views: "45K",
    lastUpdated: "2 days ago",
    isPlaylist: true,
  },
  {
    id: 17,
    title: "Tech Reviews Collection",
    thumbnail: "/tech-playlist-thumb.jpg",
    videoCount: 8,
    views: "23K",
    lastUpdated: "1 week ago",
    isPlaylist: true,
  },
  {
    id: 18,
    title: "Travel Adventures",
    thumbnail: "/travel-playlist-thumb.jpg",
    videoCount: 15,
    views: "67K",
    lastUpdated: "3 days ago",
    isPlaylist: true,
  },
]

export function VideoGrid({ section, category, onVideoSelect, isRecommendations = false }: VideoGridProps) {
  const getContent = () => {
    if (section === "shorts") {
      return shortsContent
    }
    if (section === "playlists") {
      return playlistContent
    }

    switch (category) {
      case "music":
        return mockContent.music
      case "guides":
        return mockContent.guides
      default:
        return mockContent.videos
    }
  }

  const content = getContent()

  const getGridClass = () => {
    if (isRecommendations) {
      return "space-y-3"
    }
    if (section === "shorts") {
      return "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
    }
    return "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
  }

  const getSectionTitle = () => {
    if (section === "shorts") return "Shorts"
    if (section === "subscriptions") return "Latest from your subscriptions"
    if (section === "playlists") return "Your Playlists"

    switch (category) {
      case "music":
        return "Music"
      case "guides":
        return "Guides & Tutorials"
      default:
        return "Recommended videos"
    }
  }

  const getCategoryIcon = () => {
    if (section === "playlists") return <List className="w-5 h-5" />

    switch (category) {
      case "music":
        return <Music className="w-5 h-5" />
      case "guides":
        return <BookOpen className="w-5 h-5" />
      default:
        return <Play className="w-5 h-5" />
    }
  }

  return (
    <div className="h-full overflow-y-auto pb-20 space-y-6">
      {!isRecommendations && (
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {getCategoryIcon()}
            <h2 className="text-2xl font-bold text-foreground">{getSectionTitle()}</h2>
          </div>
          {section === "playlists" ? (
            <Button variant="outline" size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Create Playlist
            </Button>
          ) : (
            section !== "shorts" && (
              <Badge variant="secondary" className="text-xs">
                {content.length} {section === "playlists" ? "playlists" : "videos"}
              </Badge>
            )
          )}
        </div>
      )}

      <div className={getGridClass()}>
        {content.map((item) => (
          <VideoCard
            key={item.id}
            video={item}
            onSelect={onVideoSelect}
            isShort={section === "shorts"}
            isRecommendation={isRecommendations}
            isPlaylist={section === "playlists"}
          />
        ))}
      </div>
    </div>
  )
}

interface VideoCardProps {
  video: any
  onSelect: (video: any) => void
  isShort?: boolean
  isRecommendation?: boolean
  isPlaylist?: boolean
}

function VideoCard({ video, onSelect, isShort = false, isRecommendation = false, isPlaylist = false }: VideoCardProps) {
  const cardClass = isRecommendation
    ? "cursor-pointer hover:bg-accent/50 transition-colors"
    : "cursor-pointer hover:shadow-lg transition-all duration-200 hover:-translate-y-1"

  const thumbnailClass = isShort
    ? "aspect-[9/16] w-full"
    : isRecommendation
      ? "aspect-video w-full"
      : "aspect-video w-full"

  return (
    <Card className={cardClass} onClick={() => onSelect(video)}>
      <CardContent className="p-0">
        <div className="relative">
          <img
            src={video.thumbnail || "/placeholder.svg"}
            alt={video.title}
            className={`${thumbnailClass} object-cover rounded-t-lg`}
          />
          <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
            {isPlaylist ? `${video.videoCount} videos` : video.duration}
          </div>
          {video.type && (
            <div className="absolute top-2 left-2">
              <Badge variant="secondary" className="text-xs">
                {video.type === "music" && <Music className="w-3 h-3 mr-1" />}
                {video.type === "guide" && <BookOpen className="w-3 h-3 mr-1" />}
                {video.type === "music" ? "Music" : video.type === "guide" ? "Guide" : "Video"}
              </Badge>
            </div>
          )}
        </div>

        <div className={`p-3 ${isRecommendation ? "space-y-1" : "space-y-2"}`}>
          <div className="flex items-start justify-between">
            <h3
              className={`font-semibold text-card-foreground line-clamp-2 ${
                isRecommendation ? "text-sm" : "text-base"
              }`}
            >
              {video.title}
            </h3>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>
                  <Download className="mr-2 h-4 w-4" />
                  Download
                </DropdownMenuItem>
                <DropdownMenuItem>Add to playlist</DropdownMenuItem>
                <DropdownMenuItem>Share</DropdownMenuItem>
                <DropdownMenuItem>Report</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {!isShort && (
            <div className="flex items-center space-x-2">
              {video.channelAvatar && (
                <img
                  src={video.channelAvatar || "/placeholder.svg"}
                  alt={video.channel}
                  className="w-6 h-6 rounded-full"
                />
              )}
              <span className={`text-muted-foreground ${isRecommendation ? "text-xs" : "text-sm"}`}>
                {video.channel}
              </span>
            </div>
          )}

          <div
            className={`flex items-center space-x-2 text-muted-foreground ${isRecommendation ? "text-xs" : "text-sm"}`}
          >
            <div className="flex items-center space-x-1">
              <Eye className="w-3 h-3" />
              <span>{video.views} views</span>
            </div>
            <span>•</span>
            <div className="flex items-center space-x-1">
              <Clock className="w-3 h-3" />
              <span>{isPlaylist ? `Updated ${video.lastUpdated}` : video.uploadTime}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

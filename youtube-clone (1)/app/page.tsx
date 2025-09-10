"use client"

import { useState } from "react"
import { VideoPlayer } from "@/components/video-player"
import { Sidebar } from "@/components/sidebar"
import { TopNavigation } from "@/components/top-navigation"
import { BottomNavigation } from "@/components/bottom-navigation"
import { VideoGrid } from "@/components/video-grid"
import { UploadModal } from "@/components/upload-modal"
import { DownloadPage } from "@/components/download-page"
import { HistoryPage } from "@/components/history-page"

export default function HomePage() {
  const [currentSection, setCurrentSection] = useState("home")
  const [currentCategory, setCurrentCategory] = useState("videos")
  const [currentPage, setCurrentPage] = useState("home")
  const [selectedVideo, setSelectedVideo] = useState(null)
  const [isUploadOpen, setIsUploadOpen] = useState(false)

  const handlePageChange = (page: string) => {
    setCurrentPage(page)
    setSelectedVideo(null)
  }

  const handleSectionChange = (section: string) => {
    setCurrentSection(section)
    setCurrentPage("home")
    setSelectedVideo(null)
  }

  return (
    <div className="flex h-screen bg-background relative">
      {/* Background glassmorphism effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />

      <Sidebar
        currentCategory={currentCategory}
        onCategoryChange={setCurrentCategory}
        currentPage={currentPage}
        onPageChange={handlePageChange}
      />

      <div className="flex-1 flex flex-col relative">
        <TopNavigation onUploadClick={() => setIsUploadOpen(true)} />

        <main className="flex-1 overflow-hidden pb-16">
          {currentPage === "downloads" ? (
            <div className="h-full overflow-y-auto">
              <DownloadPage />
            </div>
          ) : currentPage === "history" ? (
            <div className="h-full overflow-y-auto">
              <HistoryPage />
            </div>
          ) : selectedVideo ? (
            <div className="h-full flex flex-col lg:flex-row">
              <div className="flex-1 p-4">
                <VideoPlayer video={selectedVideo} onBack={() => setSelectedVideo(null)} />
              </div>
              <div className="w-full lg:w-96 p-4 border-l border-border overflow-y-auto">
                <VideoGrid
                  section={currentSection}
                  category={currentCategory}
                  onVideoSelect={setSelectedVideo}
                  isRecommendations={true}
                />
              </div>
            </div>
          ) : (
            <div className="h-full p-4">
              <VideoGrid section={currentSection} category={currentCategory} onVideoSelect={setSelectedVideo} />
            </div>
          )}
        </main>

        <BottomNavigation currentSection={currentSection} onSectionChange={handleSectionChange} />
      </div>

      <UploadModal isOpen={isUploadOpen} onClose={() => setIsUploadOpen(false)} />
    </div>
  )
}

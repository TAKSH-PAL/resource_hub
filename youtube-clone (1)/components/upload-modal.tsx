"use client"

import { useState, useCallback } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Card } from "@/components/ui/card"
import { Upload, X, Copy, Check, Film, Music, BookOpen } from "lucide-react"
import { useDropzone } from "react-dropzone"

interface UploadModalProps {
  isOpen: boolean
  onClose: () => void
}

export function UploadModal({ isOpen, onClose }: UploadModalProps) {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [isUploading, setIsUploading] = useState(false)
  const [videoDetails, setVideoDetails] = useState({
    title: "",
    description: "",
    category: "videos",
    tags: "",
  })
  const [generatedLink, setGeneratedLink] = useState("")
  const [linkCopied, setLinkCopied] = useState(false)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0]
    if (file) {
      setUploadedFile(file)
      setVideoDetails((prev) => ({
        ...prev,
        title: file.name.replace(/\.[^/.]+$/, ""),
      }))
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "video/*": [".mp4", ".avi", ".mov", ".wmv", ".flv", ".webm"],
      "audio/*": [".mp3", ".wav", ".aac", ".ogg"],
    },
    multiple: false,
  })

  const handleUpload = async () => {
    if (!uploadedFile) return

    setIsUploading(true)
    setUploadProgress(0)

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsUploading(false)
          // Generate a mock link
          const linkId = Math.random().toString(36).substring(2, 15)
          setGeneratedLink(`https://videostream.app/watch/${linkId}`)
          return 100
        }
        return prev + 10
      })
    }, 500)
  }

  const copyLink = async () => {
    if (generatedLink) {
      await navigator.clipboard.writeText(generatedLink)
      setLinkCopied(true)
      setTimeout(() => setLinkCopied(false), 2000)
    }
  }

  const resetForm = () => {
    setUploadedFile(null)
    setUploadProgress(0)
    setIsUploading(false)
    setVideoDetails({ title: "", description: "", category: "videos", tags: "" })
    setGeneratedLink("")
    setLinkCopied(false)
  }

  const handleClose = () => {
    resetForm()
    onClose()
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "music":
        return <Music className="w-4 h-4" />
      case "guides":
        return <BookOpen className="w-4 h-4" />
      default:
        return <Film className="w-4 h-4" />
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto glass-card">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Upload className="w-5 h-5" />
            <span>Upload Content</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* File Upload Area */}
          {!uploadedFile && (
            <Card className="p-8 glass-card">
              <div
                {...getRootProps()}
                className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                  isDragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                }`}
              >
                <input {...getInputProps()} />
                <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">
                  {isDragActive ? "Drop your file here" : "Upload your content"}
                </h3>
                <p className="text-muted-foreground mb-4">Drag and drop your video or audio file, or click to browse</p>
                <Button variant="outline" className="glass bg-transparent">
                  Choose File
                </Button>
                <p className="text-xs text-muted-foreground mt-2">
                  Supports: MP4, AVI, MOV, WMV, FLV, WebM, MP3, WAV, AAC, OGG
                </p>
              </div>
            </Card>
          )}

          {/* File Details */}
          {uploadedFile && (
            <Card className="p-4 glass-card">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    {getCategoryIcon(videoDetails.category)}
                  </div>
                  <div>
                    <p className="font-medium">{uploadedFile.name}</p>
                    <p className="text-sm text-muted-foreground">{(uploadedFile.size / (1024 * 1024)).toFixed(2)} MB</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setUploadedFile(null)} className="glass">
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          )}

          {/* Upload Progress */}
          {isUploading && (
            <Card className="p-4 glass-card">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Uploading...</span>
                  <span>{uploadProgress}%</span>
                </div>
                <Progress value={uploadProgress} className="w-full" />
              </div>
            </Card>
          )}

          {/* Generated Link */}
          {generatedLink && (
            <Card className="p-4 glass-card border-green-200 dark:border-green-800">
              <div className="space-y-3">
                <h3 className="font-semibold text-green-800 dark:text-green-200">Upload Complete!</h3>
                <div className="flex items-center space-x-2">
                  <Input value={generatedLink} readOnly className="flex-1 glass" />
                  <Button variant="outline" size="sm" onClick={copyLink} className="shrink-0 glass bg-transparent">
                    {linkCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </Button>
                </div>
                <p className="text-sm text-green-700 dark:text-green-300">
                  Share this link to let others view your content
                </p>
              </div>
            </Card>
          )}

          {/* Content Details Form */}
          {uploadedFile && !generatedLink && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={videoDetails.title}
                  onChange={(e) => setVideoDetails((prev) => ({ ...prev, title: e.target.value }))}
                  placeholder="Enter content title"
                  className="glass"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={videoDetails.description}
                  onChange={(e) => setVideoDetails((prev) => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe your content"
                  rows={3}
                  className="glass"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select
                    value={videoDetails.category}
                    onValueChange={(value) => setVideoDetails((prev) => ({ ...prev, category: value }))}
                  >
                    <SelectTrigger className="glass">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="glass-card">
                      <SelectItem value="videos">
                        <div className="flex items-center space-x-2">
                          <Film className="w-4 h-4" />
                          <span>Videos</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="music">
                        <div className="flex items-center space-x-2">
                          <Music className="w-4 h-4" />
                          <span>Music</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="guides">
                        <div className="flex items-center space-x-2">
                          <BookOpen className="w-4 h-4" />
                          <span>Guides</span>
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="tags">Tags</Label>
                  <Input
                    id="tags"
                    value={videoDetails.tags}
                    onChange={(e) => setVideoDetails((prev) => ({ ...prev, tags: e.target.value }))}
                    placeholder="tag1, tag2, tag3"
                    className="glass"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-end space-x-2 pt-4 border-t border-border/30">
            <Button variant="outline" onClick={handleClose} className="glass bg-transparent">
              {generatedLink ? "Close" : "Cancel"}
            </Button>
            {uploadedFile && !generatedLink && !isUploading && (
              <Button onClick={handleUpload} disabled={!videoDetails.title.trim()}>
                <Upload className="w-4 h-4 mr-2" />
                Upload Content
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

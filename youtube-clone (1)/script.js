// Application State
const appState = {
  currentPage: "home",
  currentCategory: "videos",
  sidebarCollapsed: false,
  downloads: JSON.parse(localStorage.getItem("downloads") || "[]"),
  history: JSON.parse(localStorage.getItem("history") || "[]"),
  playlists: JSON.parse(localStorage.getItem("playlists") || "[]"),
}

// Sample Data
const sampleVideos = {
  videos: [
    {
      id: "nature-doc",
      title: "Amazing Nature Documentary",
      thumbnail: "/nature-documentary.png",
      duration: "15:30",
      views: "1.2M",
      uploadDate: "2 days ago",
      channel: "Nature Channel",
      description: "Explore the wonders of nature in this breathtaking documentary.",
    },
    {
      id: "cooking-tutorial",
      title: "Perfect Pasta Recipe",
      thumbnail: "/cooking-pasta-tutorial.jpg",
      duration: "8:45",
      views: "856K",
      uploadDate: "1 week ago",
      channel: "Chef Master",
      description: "Learn how to make the perfect pasta from scratch.",
    },
    {
      id: "tech-review",
      title: "Latest Smartphone Review",
      thumbnail: "/smartphone-review-tech.jpg",
      duration: "12:20",
      views: "2.1M",
      uploadDate: "3 days ago",
      channel: "Tech Reviewer",
      description: "Comprehensive review of the latest smartphone technology.",
    },
    {
      id: "travel-vlog",
      title: "Tokyo Travel Vlog",
      thumbnail: "/tokyo-travel-vlog.png",
      duration: "20:15",
      views: "945K",
      uploadDate: "5 days ago",
      channel: "Travel Vlogger",
      description: "Join me on an amazing journey through Tokyo, Japan.",
    },
  ],
  music: [
    {
      id: "jazz-session",
      title: "Smooth Jazz Session",
      thumbnail: "/jazz-session.jpg",
      duration: "45:30",
      views: "678K",
      uploadDate: "1 day ago",
      channel: "Jazz Lounge",
      description: "Relaxing jazz music for your evening.",
    },
    {
      id: "rock-concert",
      title: "Live Rock Concert",
      thumbnail: "/rock-concert.jpg",
      duration: "1:32:45",
      views: "3.2M",
      uploadDate: "1 week ago",
      channel: "Rock Arena",
      description: "Epic live rock performance from the best bands.",
    },
  ],
  guides: [
    {
      id: "web-dev-guide",
      title: "Complete Web Development Guide",
      thumbnail: "/web-dev-guide.jpg",
      duration: "2:15:30",
      views: "1.8M",
      uploadDate: "2 weeks ago",
      channel: "Code Academy",
      description: "Learn web development from beginner to advanced.",
    },
    {
      id: "photography-tips",
      title: "Photography Tips for Beginners",
      thumbnail: "/photography-tips.jpg",
      duration: "18:45",
      views: "567K",
      uploadDate: "4 days ago",
      channel: "Photo Pro",
      description: "Essential photography tips to improve your skills.",
    },
  ],
}

// DOM Elements
const elements = {
  sidebar: document.getElementById("sidebar"),
  sidebarCollapse: document.getElementById("sidebarCollapse"),
  mainContent: document.getElementById("mainContent"),
  menuBtn: document.getElementById("menuBtn"),
  uploadBtn: document.getElementById("uploadBtn"),
  uploadModal: document.getElementById("uploadModal"),
  closeUpload: document.getElementById("closeUpload"),
  categoryBtn: document.querySelector(".category-btn"),
  categoryMenu: document.getElementById("categoryMenu"),
  videoGrid: document.getElementById("videoGrid"),
  downloadsGrid: document.getElementById("downloadsGrid"),
  historyGrid: document.getElementById("historyGrid"),
  shortsGrid: document.getElementById("shortsGrid"),
  subscriptionsGrid: document.getElementById("subscriptionsGrid"),
  playlistsGrid: document.getElementById("playlistsGrid"),
}

// Initialize Application
document.addEventListener("DOMContentLoaded", () => {
  initializeEventListeners()
  renderVideoGrid()
  updateActiveNavigation()
})

// Event Listeners
function initializeEventListeners() {
  // Sidebar collapse
  elements.sidebarCollapse.addEventListener("click", toggleSidebar)
  elements.menuBtn.addEventListener("click", toggleSidebar)

  // Navigation
  document.querySelectorAll("[data-page]").forEach((item) => {
    item.addEventListener("click", (e) => {
      e.preventDefault()
      const page = e.currentTarget.dataset.page
      navigateToPage(page)
    })
  })

  // Category selection
  elements.categoryBtn.addEventListener("click", toggleCategoryMenu)
  document.querySelectorAll(".category-item").forEach((item) => {
    item.addEventListener("click", (e) => {
      e.preventDefault()
      const category = e.currentTarget.dataset.category
      selectCategory(category)
    })
  })

  // Upload modal
  elements.uploadBtn.addEventListener("click", openUploadModal)
  elements.closeUpload.addEventListener("click", closeUploadModal)
  elements.uploadModal.addEventListener("click", (e) => {
    if (e.target === elements.uploadModal) {
      closeUploadModal()
    }
  })

  // Upload functionality
  initializeUploadFunctionality()

  // Download buttons
  document.addEventListener("click", (e) => {
    if (e.target.closest(".download-btn")) {
      const videoId = e.target.closest(".download-btn").dataset.video
      downloadVideo(videoId)
    }
  })

  // Video card clicks
  document.addEventListener("click", (e) => {
    if (e.target.closest(".video-card")) {
      const videoId = e.target.closest(".video-card").dataset.video
      playVideo(videoId)
    }
  })
}

// Sidebar Functions
function toggleSidebar() {
  appState.sidebarCollapsed = !appState.sidebarCollapsed
  elements.sidebar.classList.toggle("collapsed", appState.sidebarCollapsed)
  elements.mainContent.classList.toggle("sidebar-collapsed", appState.sidebarCollapsed)
}

// Navigation Functions
function navigateToPage(page) {
  appState.currentPage = page

  // Hide all pages
  document.querySelectorAll(".page").forEach((p) => p.classList.remove("active"))

  // Show selected page
  const targetPage = document.getElementById(page + "Page")
  if (targetPage) {
    targetPage.classList.add("active")
    targetPage.classList.add("fade-in")
  }

  // Update navigation states
  updateActiveNavigation()

  // Render content based on page
  switch (page) {
    case "home":
      renderVideoGrid()
      break
    case "downloads":
      renderDownloads()
      break
    case "history":
      renderHistory()
      break
    case "shorts":
      renderShorts()
      break
    case "subscriptions":
      renderSubscriptions()
      break
    case "playlists":
      renderPlaylists()
      break
  }
}

function updateActiveNavigation() {
  // Update sidebar navigation
  document.querySelectorAll(".sidebar-item").forEach((item) => {
    item.classList.toggle("active", item.dataset.page === appState.currentPage)
  })

  // Update bottom navigation
  document.querySelectorAll(".bottom-nav-item").forEach((item) => {
    item.classList.toggle("active", item.dataset.page === appState.currentPage)
  })
}

// Category Functions
function toggleCategoryMenu() {
  elements.categoryMenu.classList.toggle("show")
}

function selectCategory(category) {
  appState.currentCategory = category

  // Update active category
  document.querySelectorAll(".category-item").forEach((item) => {
    item.classList.toggle("active", item.dataset.category === category)
  })

  // Hide category menu
  elements.categoryMenu.classList.remove("show")

  // Re-render current content
  if (appState.currentPage === "home") {
    renderVideoGrid()
  }
}

// Video Grid Rendering
function renderVideoGrid() {
  const videos = sampleVideos[appState.currentCategory] || []
  const grid = elements.videoGrid

  grid.innerHTML = videos
    .map(
      (video) => `
        <div class="video-card" data-video="${video.id}">
            <img src="${video.thumbnail}" alt="${video.title}" class="video-thumbnail">
            <div class="video-card-content">
                <h3 class="video-card-title">${video.title}</h3>
                <div class="video-card-meta">
                    <span>${video.views} views</span>
                    <span>${video.uploadDate}</span>
                </div>
                <div class="video-card-actions">
                    <button class="card-action-btn download-btn" data-video="${video.id}" title="Download">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                            <polyline points="7,10 12,15 17,10"></polyline>
                            <line x1="12" y1="15" x2="12" y2="3"></line>
                        </svg>
                    </button>
                    <button class="card-action-btn" title="Add to playlist">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M21 15V6"></path>
                            <path d="M18.5 18a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"></path>
                            <path d="M12 12H3"></path>
                            <path d="M16 6H3"></path>
                            <path d="M12 18H3"></path>
                        </svg>
                    </button>
                    <button class="card-action-btn" title="Share">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="18" cy="5" r="3"></circle>
                            <circle cx="6" cy="12" r="3"></circle>
                            <circle cx="18" cy="19" r="3"></circle>
                            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    `,
    )
    .join("")
}

// Downloads Functions
function downloadVideo(videoId) {
  const allVideos = [...sampleVideos.videos, ...sampleVideos.music, ...sampleVideos.guides]
  const video = allVideos.find((v) => v.id === videoId)

  if (video && !appState.downloads.find((d) => d.id === videoId)) {
    const downloadedVideo = {
      ...video,
      downloadDate: new Date().toISOString(),
      downloadProgress: 100,
    }

    appState.downloads.push(downloadedVideo)
    localStorage.setItem("downloads", JSON.stringify(appState.downloads))

    // Show download notification
    showNotification(`"${video.title}" has been downloaded for offline viewing.`)
  }
}

function renderDownloads() {
  const grid = elements.downloadsGrid

  if (appState.downloads.length === 0) {
    grid.innerHTML = `
            <div class="empty-state">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="7,10 12,15 17,10"></polyline>
                    <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
                <h3>No downloads yet</h3>
                <p>Videos you download will appear here for offline viewing.</p>
            </div>
        `
    return
  }

  grid.innerHTML = appState.downloads
    .map(
      (video) => `
        <div class="video-card" data-video="${video.id}">
            <img src="${video.thumbnail}" alt="${video.title}" class="video-thumbnail">
            <div class="video-card-content">
                <h3 class="video-card-title">${video.title}</h3>
                <div class="video-card-meta">
                    <span>${video.views} views</span>
                    <span>Downloaded ${formatDate(video.downloadDate)}</span>
                </div>
                <div class="video-card-actions">
                    <button class="card-action-btn" onclick="removeDownload('${video.id}')" title="Remove download">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="3,6 5,6 21,6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    `,
    )
    .join("")
}

function removeDownload(videoId) {
  appState.downloads = appState.downloads.filter((d) => d.id !== videoId)
  localStorage.setItem("downloads", JSON.stringify(appState.downloads))
  renderDownloads()
}

// History Functions
function addToHistory(videoId) {
  const allVideos = [...sampleVideos.videos, ...sampleVideos.music, ...sampleVideos.guides]
  const video = allVideos.find((v) => v.id === videoId)

  if (video) {
    // Remove if already exists
    appState.history = appState.history.filter((h) => h.id !== videoId)

    // Add to beginning
    const historyItem = {
      ...video,
      watchDate: new Date().toISOString(),
    }

    appState.history.unshift(historyItem)

    // Keep only last 50 items
    appState.history = appState.history.slice(0, 50)

    localStorage.setItem("history", JSON.stringify(appState.history))
  }
}

function renderHistory() {
  const grid = elements.historyGrid

  if (appState.history.length === 0) {
    grid.innerHTML = `
            <div class="empty-state">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12,6 12,12 16,14"></polyline>
                </svg>
                <h3>No watch history</h3>
                <p>Videos you watch will appear here.</p>
            </div>
        `
    return
  }

  grid.innerHTML = appState.history
    .map(
      (video) => `
        <div class="video-card" data-video="${video.id}">
            <img src="${video.thumbnail}" alt="${video.title}" class="video-thumbnail">
            <div class="video-card-content">
                <h3 class="video-card-title">${video.title}</h3>
                <div class="video-card-meta">
                    <span>${video.views} views</span>
                    <span>Watched ${formatDate(video.watchDate)}</span>
                </div>
                <div class="video-card-actions">
                    <button class="card-action-btn" onclick="removeFromHistory('${video.id}')" title="Remove from history">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    `,
    )
    .join("")
}

function removeFromHistory(videoId) {
  appState.history = appState.history.filter((h) => h.id !== videoId)
  localStorage.setItem("history", JSON.stringify(appState.history))
  renderHistory()
}

// Other Page Renderers
function renderShorts() {
  const grid = elements.shortsGrid
  const shorts = sampleVideos.videos.filter((v) => Number.parseInt(v.duration.split(":")[0]) < 1)

  grid.innerHTML = shorts
    .map(
      (video) => `
        <div class="video-card" data-video="${video.id}">
            <img src="${video.thumbnail}" alt="${video.title}" class="video-thumbnail">
            <div class="video-card-content">
                <h3 class="video-card-title">${video.title}</h3>
                <div class="video-card-meta">
                    <span>${video.views} views</span>
                    <span>${video.uploadDate}</span>
                </div>
            </div>
        </div>
    `,
    )
    .join("")
}

function renderSubscriptions() {
  const grid = elements.subscriptionsGrid

  grid.innerHTML = `
        <div class="empty-state">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
                <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
            </svg>
            <h3>No subscriptions yet</h3>
            <p>Subscribe to channels to see their latest videos here.</p>
        </div>
    `
}

function renderPlaylists() {
  const grid = elements.playlistsGrid

  grid.innerHTML = `
        <div class="empty-state">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 15V6"></path>
                <path d="M18.5 18a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"></path>
                <path d="M12 12H3"></path>
                <path d="M16 6H3"></path>
                <path d="M12 18H3"></path>
            </svg>
            <h3>No playlists yet</h3>
            <p>Create playlists to organize your favorite videos.</p>
        </div>
    `
}

// Video Player Functions
function playVideo(videoId) {
  const allVideos = [...sampleVideos.videos, ...sampleVideos.music, ...sampleVideos.guides]
  const video = allVideos.find((v) => v.id === videoId)

  if (video) {
    // Add to history
    addToHistory(videoId)

    // Update video player (in a real app, you'd load the actual video)
    const videoTitle = document.querySelector(".video-title")
    if (videoTitle) {
      videoTitle.textContent = video.title
    }

    // Navigate to home if not already there
    if (appState.currentPage !== "home") {
      navigateToPage("home")
    }

    showNotification(`Now playing: ${video.title}`)
  }
}

// Upload Modal Functions
function openUploadModal() {
  elements.uploadModal.classList.add("show")
  document.body.style.overflow = "hidden"
}

function closeUploadModal() {
  elements.uploadModal.classList.remove("show")
  document.body.style.overflow = ""
  resetUploadForm()
}

function initializeUploadFunctionality() {
  const uploadArea = document.getElementById("uploadArea")
  const fileInput = document.getElementById("fileInput")
  const uploadSubmit = document.getElementById("uploadSubmit")

  // File input handling
  uploadArea.addEventListener("click", () => fileInput.click())

  // Drag and drop
  uploadArea.addEventListener("dragover", (e) => {
    e.preventDefault()
    uploadArea.style.borderColor = "#686c49"
  })

  uploadArea.addEventListener("dragleave", () => {
    uploadArea.style.borderColor = "rgba(255, 255, 255, 0.3)"
  })

  uploadArea.addEventListener("drop", (e) => {
    e.preventDefault()
    uploadArea.style.borderColor = "rgba(255, 255, 255, 0.3)"
    handleFiles(e.dataTransfer.files)
  })

  fileInput.addEventListener("change", (e) => {
    handleFiles(e.target.files)
  })

  uploadSubmit.addEventListener("click", handleUpload)
}

function handleFiles(files) {
  if (files.length > 0) {
    const file = files[0]
    document.getElementById("videoTitle").value = file.name.replace(/\.[^/.]+$/, "")
    showNotification(`Selected: ${file.name}`)
  }
}

function handleUpload() {
  const title = document.getElementById("videoTitle").value
  const description = document.getElementById("videoDescription").value
  const category = document.getElementById("videoCategory").value

  if (!title.trim()) {
    showNotification("Please enter a video title.")
    return
  }

  // Simulate upload progress
  const progressContainer = document.getElementById("uploadProgress")
  const progressFill = document.getElementById("progressFill")
  const progressText = document.getElementById("progressText")
  const linkContainer = document.getElementById("generatedLink")
  const linkInput = document.getElementById("linkInput")

  progressContainer.style.display = "block"

  let progress = 0
  const interval = setInterval(() => {
    progress += Math.random() * 15
    if (progress > 100) progress = 100

    progressFill.style.width = progress + "%"
    progressText.textContent = Math.round(progress) + "%"

    if (progress >= 100) {
      clearInterval(interval)

      // Generate link
      const videoId = "video_" + Date.now()
      const link = `https://videotube.com/watch?v=${videoId}`
      linkInput.value = link
      linkContainer.style.display = "block"

      showNotification("Video uploaded successfully!")
    }
  }, 200)
}

function resetUploadForm() {
  document.getElementById("videoTitle").value = ""
  document.getElementById("videoDescription").value = ""
  document.getElementById("videoCategory").value = "videos"
  document.getElementById("uploadProgress").style.display = "none"
  document.getElementById("generatedLink").style.display = "none"
  document.getElementById("progressFill").style.width = "0%"
  document.getElementById("progressText").textContent = "0%"
}

// Copy link functionality
document.getElementById("copyLink").addEventListener("click", () => {
  const linkInput = document.getElementById("linkInput")
  linkInput.select()
  document.execCommand("copy")
  showNotification("Link copied to clipboard!")
})

// Utility Functions
function formatDate(dateString) {
  const date = new Date(dateString)
  const now = new Date()
  const diffTime = Math.abs(now - date)
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

  if (diffDays === 1) return "today"
  if (diffDays === 2) return "yesterday"
  if (diffDays < 7) return `${diffDays} days ago`
  if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`
  return `${Math.ceil(diffDays / 30)} months ago`
}

function showNotification(message) {
  // Create notification element
  const notification = document.createElement("div")
  notification.className = "notification glass-effect"
  notification.textContent = message
  notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 24px;
        background: rgba(32, 33, 23, 0.9);
        backdrop-filter: blur(20px);
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-radius: 12px;
        padding: 16px 24px;
        color: #ffffff;
        z-index: 3000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
    `

  document.body.appendChild(notification)

  // Animate in
  setTimeout(() => {
    notification.style.transform = "translateX(0)"
  }, 100)

  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.transform = "translateX(100%)"
    setTimeout(() => {
      document.body.removeChild(notification)
    }, 300)
  }, 3000)
}

// Close category menu when clicking outside
document.addEventListener("click", (e) => {
  if (!e.target.closest(".category-selector")) {
    elements.categoryMenu.classList.remove("show")
  }
})

// Handle window resize
window.addEventListener("resize", () => {
  if (window.innerWidth <= 768) {
    elements.sidebar.classList.remove("show")
  }
})

// Mobile menu toggle
if (window.innerWidth <= 768) {
  elements.menuBtn.addEventListener("click", (e) => {
    e.stopPropagation()
    elements.sidebar.classList.toggle("show")
  })
}

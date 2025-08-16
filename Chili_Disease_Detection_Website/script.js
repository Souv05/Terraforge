class ChiliDiseaseDetector {
  constructor() {
    this.imageInput = document.getElementById("imageInput")
    this.uploadArea = document.getElementById("uploadArea")
    this.originalImage = document.getElementById("originalImage")
    this.detectionCanvas = document.getElementById("detectionCanvas")
    this.analysisSection = document.getElementById("analysisSection")
    this.statsSection = document.getElementById("statsSection")
    this.resultsContent = document.getElementById("resultsContent")
    this.loadingSpinner = document.getElementById("loadingSpinner")
    this.statsGrid = document.getElementById("statsGrid")

    this.initializeEventListeners()
    this.mockDetectionResults = this.generateMockResults()
  }

  initializeEventListeners() {
    // File input change
    this.imageInput.addEventListener("change", (e) => {
      if (e.target.files[0]) {
        this.handleImageUpload(e.target.files[0])
      }
    })

    // Drag and drop functionality
    this.uploadArea.addEventListener("dragover", (e) => {
      e.preventDefault()
      this.uploadArea.classList.add("dragover")
    })

    this.uploadArea.addEventListener("dragleave", () => {
      this.uploadArea.classList.remove("dragover")
    })

    this.uploadArea.addEventListener("drop", (e) => {
      e.preventDefault()
      this.uploadArea.classList.remove("dragover")

      const files = e.dataTransfer.files
      if (files[0] && files[0].type.startsWith("image/")) {
        this.handleImageUpload(files[0])
      }
    })

    // Click to upload
    this.uploadArea.addEventListener("click", () => {
      this.imageInput.click()
    })
  }

  handleImageUpload(file) {
    const reader = new FileReader()
    reader.onload = (e) => {
      this.originalImage.src = e.target.result
      this.originalImage.onload = () => {
        this.showAnalysisSection()
        this.simulateDetection()
      }
    }
    reader.readAsDataURL(file)
  }

  showAnalysisSection() {
    this.analysisSection.style.display = "block"
    this.analysisSection.classList.add("fade-in")
    this.analysisSection.scrollIntoView({ behavior: "smooth" })

    // Setup canvas
    this.setupCanvas()
  }

  setupCanvas() {
    const img = this.originalImage
    const canvas = this.detectionCanvas
    const ctx = canvas.getContext("2d")

    canvas.width = img.clientWidth
    canvas.height = img.clientHeight

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)
  }

  simulateDetection() {
    // Show loading
    this.loadingSpinner.style.display = "flex"
    this.resultsContent.innerHTML = ""
    this.resultsContent.appendChild(this.loadingSpinner)

    // Simulate API call delay
    setTimeout(() => {
      this.displayResults()
      this.drawBoundingBoxes()
      this.showStatistics()
    }, 2000)
  }

  generateMockResults() {
    return [
      {
        class: "Bacterial Spot (Xanthomonas)",
        confidence: 0.94,
        bbox: [120, 80, 200, 150],
        description:
          "Xanthomonas campestris infection causing characteristic dark lesions with yellow halos on leaf tissue",
      },
      {
        class: "Healthy Tissue",
        confidence: 0.89,
        bbox: [300, 120, 180, 140],
        description: "Normal healthy chili plant tissue showing optimal chlorophyll content and cellular structure",
      },
      {
        class: "Leaf Curl Virus Complex",
        confidence: 0.87,
        bbox: [50, 200, 160, 120],
        description:
          "Viral pathogen complex causing characteristic leaf deformation and reduced photosynthetic capacity",
      },
      {
        class: "Anthracnose (Colletotrichum)",
        confidence: 0.91,
        bbox: [250, 300, 140, 110],
        description: "Colletotrichum capsici fungal infection with typical sunken lesions and acervuli formation",
      },
    ]
  }

  displayResults() {
    this.loadingSpinner.style.display = "none"
    this.resultsContent.innerHTML = ""

    if (this.mockDetectionResults.length === 0) {
      this.resultsContent.innerHTML = `
                <div class="no-results">
                    <i class="fas fa-search"></i>
                    <p>No pathological conditions detected in this sample</p>
                </div>
            `
      return
    }

    this.mockDetectionResults.forEach((result, index) => {
      const detectionItem = document.createElement("div")
      detectionItem.className = "detection-item fade-in"
      detectionItem.style.animationDelay = `${index * 0.1}s`

      const confidenceColor =
        result.confidence > 0.9
          ? "var(--accent)"
          : result.confidence > 0.8
            ? "#f59e0b"
            : result.confidence > 0.7
              ? "#f97316"
              : "#ef4444"

      detectionItem.innerHTML = `
                <div class="detection-header">
                    <span class="disease-name">${result.class}</span>
                    <span class="confidence" style="background: ${confidenceColor}">
                        ${(result.confidence * 100).toFixed(1)}%
                    </span>
                </div>
                <div class="detection-details">
                    ${result.description}
                </div>
            `

      this.resultsContent.appendChild(detectionItem)
    })
  }

  drawBoundingBoxes() {
    const canvas = this.detectionCanvas
    const ctx = canvas.getContext("2d")
    const img = this.originalImage

    // Calculate scale factors
    const scaleX = canvas.width / img.naturalWidth
    const scaleY = canvas.height / img.naturalHeight

    ctx.clearRect(0, 0, canvas.width, canvas.height)

    this.mockDetectionResults.forEach((result, index) => {
      const [x, y, width, height] = result.bbox

      // Scale coordinates
      const scaledX = x * scaleX
      const scaledY = y * scaleY
      const scaledWidth = width * scaleX
      const scaledHeight = height * scaleY

      // Choose color based on confidence
      const colors = ["#4CAF50", "#2196F3", "#FF9800", "#9C27B0", "#F44336"]
      const color = colors[index % colors.length]

      // Draw bounding box
      ctx.strokeStyle = color
      ctx.lineWidth = 3
      ctx.strokeRect(scaledX, scaledY, scaledWidth, scaledHeight)

      // Draw label background
      ctx.fillStyle = color
      const label = `${result.class} (${(result.confidence * 100).toFixed(1)}%)`
      const textMetrics = ctx.measureText(label)
      const labelHeight = 25

      ctx.fillRect(scaledX, scaledY - labelHeight, textMetrics.width + 10, labelHeight)

      // Draw label text
      ctx.fillStyle = "white"
      ctx.font = "14px Arial"
      ctx.fillText(label, scaledX + 5, scaledY - 8)
    })
  }

  showStatistics() {
    const totalDetections = this.mockDetectionResults.length
    const pathologyDetections = this.mockDetectionResults.filter((r) => !r.class.includes("Healthy")).length
    const avgConfidence = this.mockDetectionResults.reduce((sum, r) => sum + r.confidence, 0) / totalDetections
    const highConfidenceDetections = this.mockDetectionResults.filter((r) => r.confidence > 0.85).length

    const stats = [
      {
        icon: "fas fa-microscope",
        title: "Total Detections",
        value: totalDetections,
        label: "Objects Analyzed",
      },
      {
        icon: "fas fa-exclamation-triangle",
        title: "Pathology Detected",
        value: pathologyDetections,
        label: "Disease Conditions",
      },
      {
        icon: "fas fa-chart-bar",
        title: "Mean Confidence",
        value: `${(avgConfidence * 100).toFixed(1)}%`,
        label: "Detection Accuracy",
      },
      {
        icon: "fas fa-certificate",
        title: "High Confidence",
        value: highConfidenceDetections,
        label: "Reliable Classifications",
      },
    ]

    this.statsGrid.innerHTML = ""
    stats.forEach((stat, index) => {
      const statCard = document.createElement("div")
      statCard.className = "stat-card fade-in"
      statCard.style.animationDelay = `${index * 0.1}s`

      statCard.innerHTML = `
                <i class="${stat.icon}"></i>
                <h4>${stat.title}</h4>
                <div class="stat-value">${stat.value}</div>
                <div class="stat-label">${stat.label}</div>
            `

      this.statsGrid.appendChild(statCard)
    })

    this.statsSection.style.display = "block"
    this.statsSection.classList.add("fade-in")
  }

  // Method to integrate with your Python backend
  async callDetectionAPI(imageFile) {
    // This is where you would integrate with your Python backend
    // Example implementation:

    const formData = new FormData()
    formData.append("image", imageFile)

    try {
      const response = await fetch("/api/detect", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        throw new Error("Detection API failed")
      }

      const results = await response.json()
      return results
    } catch (error) {
      console.error("Detection API error:", error)
      // Fallback to mock results
      return this.mockDetectionResults
    }
  }
}

// Initialize the application when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new ChiliDiseaseDetector()
})

// Add some utility functions for potential backend integration
const DetectionAPI = {
  // Convert image to base64 for API transmission
  imageToBase64: (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(reader.result.split(",")[1])
      reader.onerror = reject
      reader.readAsDataURL(file)
    })
  },

  // Format detection results from your Python model
  formatResults: (rawResults) => {
    // Adapt this to match your model's output format
    return rawResults.map((detection) => ({
      class: detection.class_name,
      confidence: detection.confidence,
      bbox: [detection.x, detection.y, detection.width, detection.height],
      description: getClassDescription(detection.class_name),
    }))
  },
}

// Helper function to get disease descriptions
function getClassDescription(className) {
  const descriptions = {
    "Bacterial Spot":
      "Xanthomonas campestris bacterial infection causing necrotic lesions with characteristic yellow halos",
    "Leaf Curl":
      "Viral pathogen complex resulting in leaf deformation, stunted growth, and reduced photosynthetic efficiency",
    "Powdery Mildew":
      "Fungal pathogen creating characteristic white mycelial growth on leaf surfaces, reducing plant vigor",
    "Healthy Tissue": "Normal plant tissue exhibiting optimal cellular structure and physiological function",
    Anthracnose: "Colletotrichum species fungal infection causing sunken lesions and potential fruit rot",
    "Mosaic Virus": "Viral infection creating characteristic mottled chlorotic patterns and systemic plant weakness",
  }

  return descriptions[className] || "Pathological condition detected - recommend consultation with plant pathologist"
}

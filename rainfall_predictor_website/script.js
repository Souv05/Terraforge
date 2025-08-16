class RainfallPredictor {
    constructor() {
      this.form = document.getElementById("rainfallForm")
      this.loadingSpinner = document.getElementById("loadingSpinner")
      this.resultsContainer = document.getElementById("resultsContainer")
      this.errorContainer = document.getElementById("errorContainer")
      this.predictionValue = document.getElementById("predictionValue")
      this.resultDescription = document.getElementById("resultDescription")
      this.inputSummary = document.getElementById("inputSummary")
      this.errorMessage = document.getElementById("errorMessage")
  
      this.initializeEventListeners()
      this.loadSampleData() // Load sample data on page load
      this.addInputValidation()
    }
  
    initializeEventListeners() {
      this.form.addEventListener("submit", (e) => this.handleSubmit(e))
      document.getElementById("loadSampleBtn").addEventListener("click", () => this.loadSampleData())
      document.getElementById("clearBtn").addEventListener("click", () => this.clearForm())
      
      // Add real-time validation feedback
      const inputs = this.form.querySelectorAll('input[type="number"]')
      inputs.forEach(input => {
        input.addEventListener('input', (e) => this.validateInput(e.target))
        input.addEventListener('blur', (e) => this.validateInput(e.target))
      })
    }

    addInputValidation() {
      const inputs = this.form.querySelectorAll('input[type="number"]')
      inputs.forEach(input => {
        input.addEventListener('input', (e) => {
          const value = parseFloat(e.target.value)
          if (value < 0) {
            e.target.setCustomValidity('Rainfall cannot be negative')
          } else if (value > 2000) {
            e.target.setCustomValidity('Value seems unusually high (>2000mm)')
          } else {
            e.target.setCustomValidity('')
          }
        })
      })
    }

    validateInput(input) {
      const value = parseFloat(input.value)
      const formGroup = input.closest('.form-group')
      
      // Remove existing validation classes
      formGroup.classList.remove('error', 'warning')
      
      if (input.value && (value < 0 || value > 2000)) {
        formGroup.classList.add('error')
      } else if (input.value && value > 1000) {
        formGroup.classList.add('warning')
      }
    }
  
    handleSubmit(e) {
      e.preventDefault()
      this.hideAllResults()
  
      const formData = this.getFormData()
  
      if (!this.validateFormData(formData)) {
        this.showError("Please fill in at least some monthly rainfall values with valid data.")
        return
      }
  
      this.showLoading()
      this.animateButton(document.getElementById("predictBtn"))
  
      // Simulate API call with more realistic timing
      setTimeout(() => {
        this.makePrediction(formData)
      }, 2000)
    }

    animateButton(button) {
      button.style.transform = 'scale(0.95)'
      setTimeout(() => {
        button.style.transform = 'scale(1)'
      }, 150)
    }
  
    getFormData() {
      const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"]
      const data = {}
  
      months.forEach((month) => {
        const value = document.getElementById(month).value
        data[month] = value ? Number.parseFloat(value) : null
      })
  
      return data
    }
  
    validateFormData(data) {
      // Check if at least some values are provided and valid
      const validValues = Object.values(data).filter(value => 
        value !== null && value !== "" && value >= 0 && value <= 2000
      )
      return validValues.length >= 3 // Require at least 3 months of data
    }
  
    // Enhanced ML model prediction simulation
    makePrediction(inputData) {
      try {
        const prediction = this.simulateRandomForestPrediction(inputData)
        const confidence = this.calculateConfidence(inputData)
        
        this.showResults(prediction, inputData, confidence)
        this.updateConfidenceIndicator(confidence)
      } catch (error) {
        this.showError("Error processing prediction. Please check your input data and try again.")
      }
    }

    calculateConfidence(data) {
      // Calculate confidence based on data completeness and patterns
      const filledMonths = Object.values(data).filter(v => v !== null).length
      const baseConfidence = (filledMonths / 12) * 0.7 + 0.3 // 30-100% range
      
      // Add some randomness for realism
      const randomFactor = 0.9 + Math.random() * 0.1
      return Math.min(baseConfidence * randomFactor, 0.95)
    }

    updateConfidenceIndicator(confidence) {
      const confidenceFill = document.querySelector('.confidence-fill')
      const confidenceText = document.querySelector('.confidence-text')
      
      if (confidenceFill && confidenceText) {
        confidenceFill.style.width = `${confidence * 100}%`
        
        if (confidence > 0.8) {
          confidenceText.textContent = 'High Confidence'
          confidenceFill.style.background = 'rgba(16, 185, 129, 0.8)'
        } else if (confidence > 0.6) {
          confidenceText.textContent = 'Medium Confidence'
          confidenceFill.style.background = 'rgba(245, 158, 11, 0.8)'
        } else {
          confidenceText.textContent = 'Low Confidence'
          confidenceFill.style.background = 'rgba(239, 68, 68, 0.8)'
        }
      }
    }
  
    // Enhanced Random Forest prediction simulation
    simulateRandomForestPrediction(data) {
      const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"]
  
      // More realistic median values based on Indian climate data
      const medianValues = {
        JAN: 15.2, FEB: 18.4, MAR: 25.6, APR: 35.8, MAY: 45.2, JUN: 120.5,
        JUL: 180.3, AUG: 165.7, SEP: 140.2, OCT: 85.4, NOV: 35.8, DEC: 20.1,
      }

      // Enhanced monsoon weights reflecting Indian rainfall patterns
      const monsoonWeights = {
        JAN: 0.4, FEB: 0.4, MAR: 0.6, APR: 0.8, MAY: 1.0, JUN: 1.6,
        JUL: 1.9, AUG: 1.8, SEP: 1.5, OCT: 1.1, NOV: 0.7, DEC: 0.4,
      }
  
      let weightedSum = 0
      let totalWeight = 0
      let filledMonths = 0
  
      months.forEach((month) => {
        const value = data[month] !== null ? data[month] : medianValues[month]
        if (data[month] !== null) filledMonths++
        
        weightedSum += value * monsoonWeights[month]
        totalWeight += monsoonWeights[month]
      })
  
      // Base prediction with seasonal adjustment
      let basePredicton = (weightedSum / totalWeight) * 12
      
      // Adjust for data completeness
      const completenessAdjustment = 0.95 + (filledMonths / 12) * 0.1
      basePredicton *= completenessAdjustment
      
      // Add realistic variance (Random Forest ensemble effect)
      const randomFactor = 0.85 + Math.random() * 0.3 // ±15% variation
      
      return Math.round(basePredicton * randomFactor * 100) / 100
    }
  
    showResults(prediction, inputData, confidence) {
      this.hideLoading()
  
      // Animate the prediction value counting up
      this.animateValue(this.predictionValue, 0, prediction, 1500)
      
      this.resultDescription.textContent = this.getResultDescription(prediction)
      this.displayInputSummary(inputData)
      
      // Show results with animation
      this.resultsContainer.classList.remove("hidden")
      this.resultsContainer.style.opacity = '0'
      this.resultsContainer.style.transform = 'translateY(20px)'
      
      setTimeout(() => {
        this.resultsContainer.style.transition = 'all 0.5s ease'
        this.resultsContainer.style.opacity = '1'
        this.resultsContainer.style.transform = 'translateY(0)'
      }, 100)
    }

    animateValue(element, start, end, duration) {
      const startTime = performance.now()
      const animate = (currentTime) => {
        const elapsed = currentTime - startTime
        const progress = Math.min(elapsed / duration, 1)
        
        // Easing function for smooth animation
        const easeOut = 1 - Math.pow(1 - progress, 3)
        const current = start + (end - start) * easeOut
        
        element.textContent = current.toFixed(1)
        
        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }
      requestAnimationFrame(animate)
    }
  
    getResultDescription(prediction) {
      if (prediction < 400) {
        return "Low rainfall predicted. This indicates arid to semi-arid conditions. Water conservation measures recommended."
      } else if (prediction < 800) {
        return "Moderate rainfall predicted. Suitable for drought-resistant crops and efficient irrigation systems."
      } else if (prediction < 1200) {
        return "Good rainfall predicted. Favorable conditions for most agricultural activities and water resource management."
      } else if (prediction < 1800) {
        return "High rainfall predicted. Excellent for agriculture and water resources. Monitor for potential flooding in low-lying areas."
      } else {
        return "Very high rainfall predicted. Exceptional water availability. Implement flood management and water storage strategies."
      }
    }
  
    displayInputSummary(inputData) {
      const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"]
      const monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December",
      ]
  
      this.inputSummary.innerHTML = ""
  
      months.forEach((month, index) => {
        const value = inputData[month]
        if (value !== null) {
          const item = document.createElement("div")
          item.className = "summary-item"
          item.innerHTML = `
            <span>${monthNames[index]}:</span>
            <span>${value} mm</span>
          `
          this.inputSummary.appendChild(item)
        }
      })
    }
  
    loadSampleData() {
      // Enhanced sample data with more realistic Indian rainfall patterns
      const sampleData = {
        JAN: 12.3, FEB: 8.4, MAR: 15.6, APR: 22.0, MAY: 35.5, JUN: 120.2,
        JUL: 250.1, AUG: 300.3, SEP: 180.4, OCT: 95.2, NOV: 40.5, DEC: 20.1,
      }
  
      // Animate the loading of sample data
      Object.keys(sampleData).forEach((month, index) => {
        setTimeout(() => {
          const input = document.getElementById(month)
          input.value = sampleData[month]
          input.style.transform = 'scale(1.05)'
          setTimeout(() => {
            input.style.transform = 'scale(1)'
          }, 200)
        }, index * 100)
      })

      this.hideAllResults()
    }
  
    clearForm() {
      // Animate clearing
      const inputs = this.form.querySelectorAll('input[type="number"]')
      inputs.forEach((input, index) => {
        setTimeout(() => {
          input.style.transform = 'scale(0.95)'
          setTimeout(() => {
            input.value = ''
            input.style.transform = 'scale(1)'
          }, 100)
        }, index * 50)
      })
      
      this.hideAllResults()
    }
  
    showLoading() {
      this.loadingSpinner.classList.remove("hidden")
      this.loadingSpinner.style.opacity = '0'
      setTimeout(() => {
        this.loadingSpinner.style.transition = 'opacity 0.3s ease'
        this.loadingSpinner.style.opacity = '1'
      }, 50)
    }
  
    hideLoading() {
      this.loadingSpinner.style.opacity = '0'
      setTimeout(() => {
        this.loadingSpinner.classList.add("hidden")
      }, 300)
    }
  
    showError(message) {
      this.hideLoading()
      this.errorMessage.textContent = message
      this.errorContainer.classList.remove("hidden")
      
      // Add shake animation for errors
      this.errorContainer.style.animation = 'shake 0.5s ease-in-out'
      setTimeout(() => {
        this.errorContainer.style.animation = ''
      }, 500)
    }
  
    hideAllResults() {
      this.loadingSpinner.classList.add("hidden")
      this.resultsContainer.classList.add("hidden")
      this.errorContainer.classList.add("hidden")
    }
  }
  
  // Enhanced API Integration Helper
  class APIClient {
    constructor(baseURL = "http://localhost:8000") {
      this.baseURL = baseURL
    }
  
    async predict(inputData) {
      try {
        const response = await fetch(`${this.baseURL}/predict`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
          },
          body: JSON.stringify(inputData),
        })
  
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }
  
        const result = await response.json()
        return {
          prediction: result.predicted_annual_rainfall_mm,
          confidence: result.confidence || 0.85,
          model_version: result.model_version || "1.0"
        }
      } catch (error) {
        console.error("API Error:", error)
        throw error
      }
    }

    async getModelInfo() {
      try {
        const response = await fetch(`${this.baseURL}/model-info`)
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`)
        return await response.json()
      } catch (error) {
        console.error("Model Info Error:", error)
        throw error
      }
    }
  }

  // Add CSS for animations
  const style = document.createElement('style')
  style.textContent = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-5px); }
      75% { transform: translateX(5px); }
    }
    
    .form-group.error input {
      border-color: var(--error-500);
      background-color: var(--error-100);
    }
    
    .form-group.warning input {
      border-color: var(--warning-500);
      background-color: #fef3c7;
    }
    
    input {
      transition: all 0.2s ease;
    }
  `
  document.head.appendChild(style)
  
  // Initialize the application when DOM is loaded
  document.addEventListener("DOMContentLoaded", () => {
    new RainfallPredictor()
  })
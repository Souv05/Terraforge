# Chili Disease Detection Web Interface

A modern web interface for YOLOv8-based chili plant disease detection system.

## Features

- **Drag & Drop Image Upload**: Easy image upload with visual feedback
- **Real-time Detection**: AI-powered disease detection with bounding boxes
- **Detailed Results**: Confidence scores and disease descriptions
- **Statistics Dashboard**: Detection metrics and analysis
- **Responsive Design**: Works on desktop and mobile devices
- **Pure HTML/CSS/JS**: No frameworks required

## Setup Instructions

### Frontend (Web Interface)
1. Open `index.html` in a web browser
2. The interface works with mock data by default
3. For real detection, set up the Python backend

### Backend (Python API)
1. Install required packages:
   \`\`\`bash
   pip install flask flask-cors ultralytics opencv-python pillow numpy
   \`\`\`

2. Update the model path in `backend/app.py`:
   ```python
   MODEL_PATH = "path/to/your/best.pt"
   \`\`\`

3. Run the Flask server:
   \`\`\`bash
   python backend/app.py
   \`\`\`

4. Update the API endpoint in `script.js` if needed

## Integration with Your Model

To integrate with your trained YOLOv8 model:

1. **Update Model Path**: Change `MODEL_PATH` in `backend/app.py`
2. **Modify Class Names**: Update disease descriptions in `script.js`
3. **Adjust Confidence Threshold**: Modify the `conf` parameter in detection
4. **Customize UI**: Update colors, labels, and styling as needed

## File Structure

\`\`\`
├── index.html          # Main web interface
├── styles.css          # Styling and responsive design
├── script.js           # Frontend logic and API integration
├── backend/
│   └── app.py         # Flask API server
└── README.md          # This file
\`\`\`

## API Endpoints

- `POST /api/detect` - Upload image for disease detection
- `GET /api/health` - Check API health status

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## License

This project is open source and available under the MIT License.

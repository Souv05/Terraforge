# Rainfall Prediction Website

A pure HTML/CSS/JavaScript website that interfaces with a Machine Learning model to predict annual rainfall based on monthly rainfall inputs.

## Features

- **Interactive Form**: Input monthly rainfall data (January through December)
- **Real-time Prediction**: Get instant annual rainfall predictions
- **Sample Data**: Load sample data to test the system
- **Responsive Design**: Works on desktop and mobile devices
- **Visual Results**: Clear display of predictions with contextual descriptions
- **Input Summary**: Review of entered data alongside results

## Model Information

- **Algorithm**: Random Forest Regressor (200 estimators)
- **Training Data**: Historical Indian rainfall data (1901-2015)
- **Features**: 12 monthly rainfall values (JAN-DEC)
- **Target**: Annual rainfall prediction in millimeters

## Usage

1. Open `index.html` in a web browser
2. Enter monthly rainfall values in millimeters
3. Click "Predict Annual Rainfall" to get results
4. Use "Load Sample Data" to test with example values
5. Use "Clear All" to reset the form

## API Integration

The website currently uses a simulated prediction model. To connect to your FastAPI backend:

1. Update the `baseURL` in the `APIClient` class to your FastAPI server URL
2. Uncomment the API integration code in `script.js`
3. Replace the `makePrediction` method to use the real API

### FastAPI Backend Setup

Your FastAPI backend should be running on `http://localhost:8000` with the `/predict` endpoint accepting POST requests with monthly rainfall data.

## File Structure

\`\`\`
├── index.html          # Main HTML page
├── styles.css          # CSS styling
├── script.js           # JavaScript functionality
└── README.md          # This file
\`\`\`

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Customization

- Modify `styles.css` to change the visual appearance
- Update `script.js` to add new features or modify prediction logic
- Edit `index.html` to change the layout or add new sections

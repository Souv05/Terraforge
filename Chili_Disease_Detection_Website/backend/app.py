from flask import Flask, request, jsonify
from flask_cors import CORS
import cv2
import numpy as np
from ultralytics import YOLO
import base64
from PIL import Image
import io

app = Flask(__name__)
CORS(app)  # Enable CORS for web integration

# Load your trained model
MODEL_PATH = r"D:\coding\Terraforge\Chili_Disease_Detection\runs\train\yolov8_chilli\weights\best.pt"  # Update this path
model = YOLO(MODEL_PATH)

@app.route('/api/detect', methods=['POST'])
def detect_diseases():
    try:
        # Get image from request
        if 'image' not in request.files:
            return jsonify({'error': 'No image provided'}), 400
        
        image_file = request.files['image']
        
        # Convert to OpenCV format
        image = Image.open(image_file.stream)
        image_array = np.array(image)
        
        # Convert RGB to BGR for OpenCV
        if len(image_array.shape) == 3:
            image_array = cv2.cvtColor(image_array, cv2.COLOR_RGB2BGR)
        
        # Run detection
        results = model.predict(image_array, imgsz=320, conf=0.3)
        
        # Format results
        detections = []
        for result in results:
            boxes = result.boxes
            if boxes is not None:
                for box in boxes:
                    # Get bounding box coordinates
                    x1, y1, x2, y2 = box.xyxy[0].cpu().numpy()
                    confidence = box.conf[0].cpu().numpy()
                    class_id = int(box.cls[0].cpu().numpy())
                    class_name = model.names[class_id]
                    
                    detection = {
                        'class_name': class_name,
                        'confidence': float(confidence),
                        'x': int(x1),
                        'y': int(y1),
                        'width': int(x2 - x1),
                        'height': int(y2 - y1)
                    }
                    detections.append(detection)
        
        return jsonify({
            'success': True,
            'detections': detections,
            'total_detections': len(detections)
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({'status': 'healthy', 'model_loaded': True})

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)

import cv2
from ultralytics import YOLO

# ----------------------------
# Load trained model
# ----------------------------
model_path = r"D:/coding/Terraforge/Chili_Disease_Detection_Website/Chili_Disease_Detection/runs/train/yolov8_chilli/weights/best.pt"
model = YOLO(model_path)

# ----------------------------
# Open webcam
# ----------------------------
cap = cv2.VideoCapture(0)  # 0 = default webcam

while True:
    ret, frame = cap.read()
    if not ret:
        break

    # ----------------------------
    # Run detection
    # ----------------------------
    results = model.predict(frame, imgsz=320, conf=0.3)
    annotated_frame = results[0].plot()  # Draw bounding boxes

    # ----------------------------
    # Display results
    # ----------------------------
    cv2.imshow("Live Chilli Detection", annotated_frame)

    # Press 'q' to quit
    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

cap.release()
cv2.destroyAllWindows()

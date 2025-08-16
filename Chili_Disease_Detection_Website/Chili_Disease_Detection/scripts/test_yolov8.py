# scripts/test_yolov8.py
from ultralytics import YOLO

# ----------------------------
# Paths
# ----------------------------
model_path = r"C:/Users/SUBHRANIL/Desktop/Machine Learning Models/smart_farming_ai/Chili_Disease_Detection/runs/train/yolov8_chilli/weights/best.pt"
val_yaml = r"C:/Users/SUBHRANIL/Desktop/Machine Learning Models/smart_farming_ai/Chili_Disease_Detection/data/wadha_version/data.yaml"

# ----------------------------
# Load trained model
# ----------------------------
model = YOLO(model_path)

# ----------------------------
# Evaluate model
# ----------------------------
results = model.val(
    data=val_yaml,
    imgsz=320,
    batch=16,
    device='cpu'  # change to '0' if GPU available
)

# ----------------------------
# Display metrics
# ----------------------------
print("Evaluation Metrics:")
print(f"mAP50: {results.box.map50():.4f}")
print(f"mAP50-95: {results.box.map():.4f}")
print(f"Mean Precision: {results.box.mp():.4f}")
print(f"Mean Recall: {results.box.mr():.4f}")

# Class-wise precision and recall
for i, cls_name in results.names.items():
    print(f"\nClass '{cls_name}':")
    print(f"  Precision: {results.box.p[i]:.4f}")
    print(f"  Recall:    {results.box.r[i]:.4f}")

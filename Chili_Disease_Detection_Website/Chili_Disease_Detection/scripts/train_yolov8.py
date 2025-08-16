# scripts/train_yolov8.py
from ultralytics import YOLO
import os
import pandas as pd
import matplotlib.pyplot as plt

# ----------------------------
# Configuration
# ----------------------------
dataset_yaml = r"C:/Users/SUBHRANIL/Desktop/Machine Learning Models/smart_farming_ai/Chili_Disease_Detection/data/wadha_version/data.yaml"
pretrained_model = r"C:/Users/SUBHRANIL/Desktop/Machine Learning Models/smart_farming_ai/Chili_Disease_Detection/models/yolov8n.pt"
epochs = 50
batch_size = 16
img_size = 320
project = r"C:/Users/SUBHRANIL/Desktop/Machine Learning Models/smart_farming_ai/Chili_Disease_Detection/runs/train"
name = "yolov8_chilli"

# ----------------------------
# Initialize YOLOv8 model
# ----------------------------
model = YOLO(pretrained_model)

# ----------------------------
# Start training with built-in EarlyStopping
# ----------------------------
model.train(
    data=dataset_yaml,
    epochs=epochs,
    imgsz=img_size,
    batch=batch_size,
    project=project,
    name=name,
    exist_ok=True,
    device='cpu',  # change to '0' if using GPU
    patience=10,   # built-in early stopping: stops if no improvement in 10 epochs
    save=True      # ensures best model is saved automatically
)

# ----------------------------
# Plot training metrics
# ----------------------------
metrics_path = os.path.join(project, name, "metrics.csv")
if os.path.exists(metrics_path):
    df = pd.read_csv(metrics_path)
    plt.figure(figsize=(10,6))
    if 'metrics/box/mAP50' in df.columns:
        plt.plot(df['epoch'], df['metrics/box/mAP50'], label='mAP50')
    if 'metrics/cls/accuracy' in df.columns:
        plt.plot(df['epoch'], df['metrics/cls/accuracy'], label='Class Accuracy')
    plt.xlabel('Epoch')
    plt.ylabel('Metrics')
    plt.title('YOLOv8 Training Metrics')
    plt.legend()
    plt.grid(True)
    plot_path = os.path.join(project, name, "training_plot.png")
    plt.savefig(plot_path)
    plt.show()
    print(f"Training plot saved at {plot_path}")

print(f"Training finished. Best model saved in {project}/{name}/weights/best.pt")

---
title: "Autonomous Logistics UGV"
description: "Autonomous vehicle course project using ROS2 and computer vision. Developed lane following and object detection algorithms for a 1/10th scale car."
heroImage: "robocar_horizontal.jpg"
tags: ["ROS2", "Python", "Computer Vision", "Autonomous Driving", "NVIDIA Jetson", "YOLOv8"]
publishDate: 2025-12-13
githubLink: "https://github.com/UCSD-ECEMAE-148/fall-2025-final-project-team-14"
---
## Overview

Our team built an **autonomous mail delivery robot** for the UCSD ECE/MAE 148 course. The goal was to navigate a simulated city environment, following lanes, obeying traffic signals (stop signs), and delivering packages to designated addresses marked by AprilTags.

![Team 14 Delivery Bot](./robocar_horizontal.jpg)

## Key Features

- **Lane Following**: Robust PID control loop using computer vision to stay centered in lanes.
- **Object Detection**: Custom-trained YOLOv8 Nano model running on an OAK-D camera to detect stop signs and pedestrians.
- **AprilTag Localization**: Precise pose estimation to identify delivery targets.
- **Mission Control**: State machine architecture (ROS2) handling navigation, waiting, and delivery logic.

## System Architecture

The robot is built on a 1/10th scale chassis powered by an NVIDIA Jetson Orin Nano. We used a distributed node architecture in ROS2.

### Hardware Setup

- **Compute**: NVIDIA Jetson Orin Nano
- **Camera**: Luxonis OAK-D (Wide Angle)
- **Chassis**: Traxxas / Custom 3D Printed mounts
- **Actuation**: VESC Motor Controller + Servo Steering

### Neural Network: YOLOv8

We trained a custom **YOLOv8 Nano** model on a dataset of our specific delivery boxes and course elements. This model was compiled into a `.blob` file to run natively on the OAK-D's Myriad X VPU, essentially offloading the heavy inference work from the main CPU.

![YOLO Model Result](./image.png)
*The model detecting a delivery target in low-light conditions.*

## Development Process

### 1. Data Collection & Training

We collected over **500 images** of the course environment and labeled them using Roboflow. The dataset helped our model generalize well to different lighting conditions.

![Roboflow Training](./roboflow.png)

### 2. ROS2 Implementation

We developed several custom nodes:

- `lane_follower_node`: Processes camera feed to find lane centroids.
- `object_detector_node`: Wrapper for the OAK-D AI pipeline.
- `mission_controller`: The "brain" that switches between following lanes and executing delivery stops.

## Results

Our robot successfully navigated the final course, stopping correctly at all stop signs and delivering the payload to the correct address **80% of the time** during the final demo.

<div class="relative w-full aspect-video border-4 border-[var(--border-color)] shadow-[8px_8px_0px_0px_var(--border-color)] mb-8">
  <iframe
    class="w-full h-full"
    src="https://www.youtube.com/embed/VivayishKWo"
    title="YouTube video player"
    frameborder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowfullscreen
  ></iframe>
</div>

![Robot Structure](./robot_structure.png)

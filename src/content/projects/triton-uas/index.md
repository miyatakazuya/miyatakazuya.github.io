---
title: "TritonUAS: Autonomous Drone System"
description: "Student-led project focused on developing autonomous unmanned aerial systems (UAS) for competition and research."
heroImage: "hero_placeholder.jpg"
tags: ["UAS", "Autonomous Drone", "Path Planning", "Computer Vision", "Systems Engineering"]
publishDate: 2026-02-15
githubLink: "https://github.com/TritonUAS"
---

## Overview

TritonUAS is a student organization at UCSD dedicated to designing, building, and flying autonomous unmanned aerial systems. The team participates in the AUVSI SUAS competition annually.

**[TODO: Insert detailed project overview here. Focus on the mission objective, the scale of the system, and the primary challenges addressed.]**

![System Overiew](./system_overview_placeholder.jpg)

## Key Features

- **Autonomous Flight**: Full autonomous waypoint navigation and mission execution.
- **Target Recognition**: Computer vision system for identifying targets on the ground.
- **Air Drop**: Mechanism for autonomous payload delivery to a specified GPS coordinate.
- **Ground Control**: Custom ground control station software for mission planning and monitoring.

**[TODO: Expand on specific technical features. Mention specific algorithms used (e.g., A* path planning, YOLO for detection).]**

## System Architecture

The UAS consists of a custom airframe, onboard avionics, and a ground station link.

### Hardware Setup

- **Airframe**: Custom composite or off-the-shelf airframe modified for autonomy.
- **Flight Controller**: Pixhawk or similar.
- **Onboard Computer**: NVIDIA Jetson / Raspberry Pi for high-level tasks.
- **Communications**: Long-range telemetry link (e.g., RFD900).

### Software Stack

The software stack is built on ROS/ROS2, utilizing MAVLink for communication with the flight controller.

**[TODO: Insert diagram of software architecture.]**

## Development Process

### 1. Simulation

Testing algorithms in simulation (Gazebo/AirSim) before real-world flight tests.

### 2. Field Testing

Iterative testing at the flight field to validate control loops and autonomy logic.

## Results

**[TODO: Summarize competition results or key milestones achieved.]**

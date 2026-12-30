 <div align="center">

# NEXUS AI — SMART BLIND STICK

<img src="https://readme-typing-svg.demolab.com?font=Orbitron&weight=700&size=25&duration=3000&pause=1000&color=00D9FF&center=true&vCenter=true&width=850&lines=NEXUS+AI+-+Smart+Blind+Stick;Intelligence+Beyond+Vision;AI+Powered+Assistive+Navigation;Computer+Vision+%7C+IoT+%7C+Embedded+Systems;Technology+for+Accessibility" alt="Typing SVG" />

<br/>

![AI](https://img.shields.io/badge/Artificial_Intelligence-00D9FF?style=for-the-badge)
![IoT](https://img.shields.io/badge/Internet_of_Things-FF6F00?style=for-the-badge)
![ESP32](https://img.shields.io/badge/ESP32-E7352C?style=for-the-badge&logo=espressif&logoColor=white)
![Computer Vision](https://img.shields.io/badge/Computer_Vision-8A2BE2?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Prototype-success?style=for-the-badge)

<br/>

<img src="./1.jpg" width="90%" alt="Nexus AI Smart Blind Stick"/>

<br/>

### Intelligent Navigation. Enhanced Accessibility. Independent Mobility.

[![Live Website](https://img.shields.io/badge/Live_Website-Visit_NEXUS_AI-black?style=for-the-badge&logo=vercel)](https://smart-blind-stick-nexus08.vercel.app/)

</div>

---

## 📖 Project Overview

**NEXUS AI** is an AI-powered smart blind stick designed to assist visually impaired individuals with obstacle detection, environmental awareness, emergency communication and independent navigation.

The system combines Artificial Intelligence, Computer Vision, Internet of Things (IoT), Embedded Systems and Cloud Computing to provide an intelligent assistive navigation solution.

Unlike conventional walking sticks, NEXUS AI uses multiple sensors, camera-based detection and real-time feedback to help users understand their surroundings.

---

## 🎯 Project Objectives

- Improve accessibility for visually impaired individuals.
- Detect nearby obstacles in real time.
- Provide directional vibration and audio alerts.
- Identify environmental hazards using computer vision.
- Enable GPS-based emergency communication.
- Provide a centralized monitoring dashboard.
- Integrate embedded hardware with cloud technologies.
- Develop an affordable assistive technology prototype.

---

## ✨ Key Features

| Feature | Description |
|---|---|
| AI Object Detection | Identifies objects using computer vision |
| Obstacle Detection | Detects nearby obstacles using ultrasonic sensors |
| Directional Detection | Monitors left, front and right directions |
| Haptic Feedback | Provides directional vibration alerts |
| Audio Alerts | Warns users through buzzer feedback |
| GPS Tracking | Supports location-based monitoring |
| Emergency SOS | Supports emergency location communication |
| ESP32-CAM | Captures environmental images |
| Live Dashboard | Displays device and detection information |
| Cloud Integration | Supports centralized data and image storage |
| Hazard Detection | Designed to identify environmental hazards |
| Responsive Interface | Supports mobile and desktop devices |

---

## 🛠️ Technology Stack

<div align="center">

### Frontend Development

<img src="https://skillicons.dev/icons?i=react,ts,js,html,css,tailwind,vite,threejs&perline=8" />

<br/>

React • TypeScript • JavaScript • HTML • CSS  
Tailwind CSS • Vite • Three.js • Framer Motion • Lenis

### Backend Development

<img src="https://skillicons.dev/icons?i=nodejs,express,ts&perline=8" />

<br/>

Node.js • Express.js • TypeScript • REST API

### Database & Cloud

<img src="https://skillicons.dev/icons?i=supabase,postgres,mongodb,vercel&perline=8" />

<br/>

Supabase • PostgreSQL • MongoDB • Vercel

### Artificial Intelligence & Embedded Systems

<img src="https://skillicons.dev/icons?i=py,opencv,arduino,cpp,c&perline=8" />

<br/>

Python • OpenCV • YOLO • Roboflow  
Arduino IDE • Embedded C • ESP32

### Development Tools

<img src="https://skillicons.dev/icons?i=git,github,vscode,npm&perline=8" />

</div>

---

## ⚙️ Hardware Components

| Component | Quantity | Purpose |
|---|---:|---|
| ESP32 DevKit V1 | 1 | Main microcontroller |
| ESP32-CAM | 1 | Environmental image capture |
| HC-SR04 Ultrasonic Sensor | 3 | Directional obstacle detection |
| SSD1306 OLED Display | 1 | Device status and distance display |
| Vibration Motor | 2 | Directional haptic feedback |
| Buzzer | 1 | Audio warning |
| NEO-6M GPS Module | 1 | Location tracking |
| SIM800L GSM Module | 1 | Emergency SMS communication |
| Push Button | 1 | SOS activation |
| Motor Driver Components | As required | Safe motor control |
| Power Supply | 1 | System power |
| Walking Stick Frame | 1 | Physical structure |

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[Environment] --> B[Ultrasonic Sensors]
    A --> C[ESP32-CAM]

    B --> D[ESP32 Microcontroller]

    D --> E[Vibration Motors]
    D --> F[Buzzer]
    D --> G[OLED Display]

    C --> H[Backend REST API]
    H --> I[AI Detection Engine]

    I --> J[YOLO / Roboflow]
    J --> K[Detection Results]

    K --> L[Supabase Database]
    C --> M[Cloud Image Storage]

    L --> N[Web Dashboard]
    M --> N

    O[SOS Button] --> D
    P[GPS Module] --> D
    D --> Q[GSM Module]
    Q --> R[Emergency Contact]
```

---

## 🔄 Working Principle

### 1. Environmental Monitoring

Three ultrasonic sensors monitor obstacles in the left, front and right directions.

### 2. Obstacle Detection

The ESP32 processes sensor measurements and determines whether an obstacle is within the configured detection range.

### 3. User Feedback

Vibration motors and the buzzer provide directional warnings to the user.

### 4. Image Acquisition

The ESP32-CAM captures images of the surrounding environment.

### 5. Artificial Intelligence

Captured images are processed using the AI detection pipeline to identify supported objects and environmental hazards.

### 6. Cloud Communication

Detection results and captured images can be transferred to the backend and cloud storage.

### 7. Emergency Assistance

The GPS and GSM modules support emergency communication with location information.

### 8. Dashboard Monitoring

The web application provides a centralized interface for viewing device information and detection results.

---

## 🧠 Artificial Intelligence

NEXUS AI integrates computer vision to improve environmental awareness.

### AI Technologies

- YOLO-based object detection
- Roboflow inference
- Computer vision
- Instance segmentation
- Image preprocessing
- Real-time image analysis
- Confidence-based detection

### Detection Applications

The system is designed to support detection of:

- Pedestrians
- Vehicles
- Road obstacles
- Potholes
- Staircases
- Road crossings
- Environmental hazards

Detection accuracy depends on the trained model, lighting conditions, camera position and available network connectivity.

---

## 📸 Project Gallery

<div align="center">

<table>
<tr>
<td width="50%">
<img src="./1.jpg" width="100%" alt="Smart Blind Stick"/>
<h4>Smart Blind Stick</h4>
</td>
<td width="50%">
<img src="./2.jpg" width="100%" alt="Hardware Prototype"/>
<h4>Hardware Prototype</h4>
</td>
</tr>
<tr>
<td colspan="2" align="center">
<img src="./3.jpg" width="65%" alt="Nexus AI Prototype"/>
<h4>NEXUS AI Prototype</h4>
</td>
</tr>
</table>

</div>

---

## 🚦 Real-World Application Scenarios

<div align="center">

<table>
<tr>
<td width="33%">
<img src="./detecting-pothole.jpg" width="100%" alt="Pothole Detection"/>
<h4>Pothole Detection</h4>
</td>
<td width="33%">
<img src="./road-crossing.jpg" width="100%" alt="Road Crossing"/>
<h4>Road Crossing Assistance</h4>
</td>
<td width="33%">
<img src="./walking-on-stairs.jpg" width="100%" alt="Staircase Detection"/>
<h4>Staircase Assistance</h4>
</td>
</tr>
</table>

</div>

---

## 🎥 Project Demonstration

<div align="center">

[![Watch Demo](https://img.shields.io/badge/Watch_Project_Demonstration-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](./stick-video.mp4)

</div>

The demonstration video showcases the smart blind stick prototype and its intended assistive navigation capabilities.

---

## 🌐 Web Dashboard

The NEXUS AI web application provides a modern interface for monitoring the smart blind stick.

### Dashboard Capabilities

- Device monitoring
- AI detection results
- Environmental image visualization
- Detection history
- Cloud-connected architecture
- Responsive user interface
- Device status information
- Centralized data management

### Live Application

https://smart-blind-stick-nexus08.vercel.app/

---

## ☁️ Cloud Architecture

```mermaid
flowchart LR
    A[ESP32-CAM] --> B[Express Backend]
    B --> C[AI Inference]
    C --> B
    B --> D[Supabase Database]
    B --> E[Private Image Storage]
    B --> F[MongoDB Fallback]
    D --> G[React Dashboard]
    E --> G
    G --> H[Mobile / Desktop]
```

### Cloud Responsibilities

| Technology | Responsibility |
|---|---|
| Supabase | Database and cloud storage |
| PostgreSQL | Structured data management |
| MongoDB | Alternative data persistence |
| Express.js | Backend API and communication |
| Roboflow | AI inference |
| Vercel | Web application deployment |

---

## 📂 Project Structure

```text
Ai-based-smart-blind-stick/
│
├── client/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server/
│
├── scripts/
│   ├── esp32_cam_nexus_ai.ino
│   └── run-inference.js
│
├── supabase/
│
├── frames/
│
├── 1.jpg
├── 2.jpg
├── 3.jpg
├── detecting-pothole.jpg
├── road-crossing.jpg
├── walking-on-stairs.jpg
├── stick-video.mp4
│
├── .gitignore
├── package.json
├── package-lock.json
├── vercel.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- Git
- Arduino IDE
- ESP32 board support
- Supabase account
- Roboflow account

Python may also be required for local AI inference.

### Step 1 — Clone the Repository

```bash
git clone https://github.com/Karthi8822-glitch/Ai-based-smart-blind-stick.git
```

### Step 2 — Open the Project

```bash
cd Ai-based-smart-blind-stick
```

### Step 3 — Install Dependencies

```bash
npm install
```

```bash
npm run install:all
```

### Step 4 — Configure Environment Variables

Create the required `.env` files according to the backend and frontend configuration.

Example configuration:

```env
PORT=5001

SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

MONGODB_URI=your_mongodb_connection_string

ROBOFLOW_API_KEY=your_roboflow_api_key

JWT_SECRET=your_secure_jwt_secret
DEVICE_SECRET=your_secure_device_secret
```

These are example variable names. Verify the exact names required by the application source code.

Never commit actual API keys, database credentials or authentication secrets to GitHub.

### Step 5 — Start Development Server

```bash
npm run dev
```

### Step 6 — Open the Application

Frontend:

```text
http://localhost:5173
```

Backend:

```text
http://localhost:5001
```

---

## 📦 Available Commands

| Command | Description |
|---|---|
| `npm install` | Install root dependencies |
| `npm run install:all` | Install application dependencies |
| `npm run dev` | Start development environment |
| `npm run build` | Build frontend application |
| `npm run build:client` | Build frontend |
| `npm run build:server` | Build backend |
| `npm run inference` | Run inference script |
| `npm run client:preview` | Preview frontend build |
| `npm run server` | Run backend |

---

## 🔌 ESP32-CAM Setup

1. Install Arduino IDE.
2. Install ESP32 board support.
3. Connect the ESP32-CAM using a compatible programmer.
4. Open the firmware file:

```text
scripts/esp32_cam_nexus_ai.ino
```

5. Configure Wi-Fi credentials.
6. Configure the backend API address.
7. Configure device authentication credentials.
8. Select the correct ESP32-CAM board.
9. Compile and upload the firmware.
10. Open Serial Monitor to verify communication.

---

## 🔐 Security

The application architecture supports security mechanisms such as:

- JWT-based authentication
- Device authentication
- Private cloud image storage
- Environment-based configuration
- Protected backend communication
- Database access control

### Recommended Security Practices

- Never expose private API keys.
- Keep service role credentials on the backend.
- Use HTTPS for production communication.
- Enable appropriate Supabase Row Level Security policies.
- Validate incoming device requests.
- Rotate exposed authentication credentials.
- Restrict unauthorized access to captured images.
- Keep sensitive configuration files in `.gitignore`.

---

## 📱 Responsive Design

The web application is designed to support multiple screen sizes.

| Platform | Support |
|---|---|
| Desktop | Supported |
| Laptop | Supported |
| Tablet | Responsive layout |
| Mobile | Responsive layout |

---

## 💡 Advantages

- Contactless obstacle detection
- Directional vibration feedback
- AI-assisted environmental awareness
- Emergency communication support
- Cloud-connected monitoring
- Modular hardware architecture
- Expandable software architecture
- Accessibility-focused design
- Potential for affordable implementation

---

## 🚧 Future Enhancements

- [ ] Advanced offline AI inference
- [ ] Voice-based navigation
- [ ] Mobile application integration
- [ ] Improved GPS tracking
- [ ] Fall detection
- [ ] Automatic emergency alerts
- [ ] Battery health monitoring
- [ ] Multilingual voice assistance
- [ ] Advanced pothole detection
- [ ] Traffic signal recognition
- [ ] Improved waterproof enclosure
- [ ] Energy-efficient hardware optimization
- [ ] Real-time route guidance
- [ ] Caregiver monitoring application
- [ ] Improved edge AI processing

---

## 🌍 Sustainable Development Goals

The project aligns with the following United Nations Sustainable Development Goals.

| SDG | Objective |
|---|---|
| SDG 3 | Good Health and Well-Being |
| SDG 9 | Industry, Innovation and Infrastructure |
| SDG 10 | Reduced Inequalities |
| SDG 11 | Sustainable Cities and Communities |

NEXUS AI aims to contribute to inclusive technology, accessibility and assistive innovation.

---

## ⚠️ Disclaimer

NEXUS AI is an experimental assistive technology prototype developed for educational, research and innovation purposes.

It is not a certified medical or safety device and should not replace conventional mobility aids, professional mobility training or established road safety practices.

AI predictions, sensor readings and emergency communication may be affected by environmental conditions, hardware limitations and network availability.

---

## 🤝 Contributing

Contributions, suggestions and feature improvements are welcome.

1. Fork the repository.
2. Create a new feature branch.
3. Implement your changes.
4. Commit your changes.
5. Push to your branch.
6. Open a pull request.

```bash
git checkout -b feature/new-feature
```

```bash
git add .
git commit -m "Add new feature"
git push origin feature/new-feature
```

---

## ⭐ Support the Project

If you find this project useful:

- Star this repository.
- Fork the repository.
- Report issues.
- Suggest new features.
- Contribute improvements.
- Share the project.

---

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Orbitron&size=22&duration=3000&pause=1000&color=00D9FF&center=true&vCenter=true&width=750&lines=Technology+Without+Barriers;Innovation+For+Accessibility;Intelligence+Beyond+Vision;NEXUS+AI" alt="Animated Footer"/>

### NEXUS AI

**Artificial Intelligence • IoT • Computer Vision • Accessibility**

*Building technology for a more inclusive future.*

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:000000,100:00D9FF&height=120&section=footer"/>

</div>

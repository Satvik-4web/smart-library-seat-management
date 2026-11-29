<div align="center">

<img src="assets/tiet-logo.svg" alt="Thapar Institute of Engineering and Technology" width="160" />

# 🏛️ LibraryOS: Smart Library Seat Management System

### *Next-Generation Real-Time 3D Digital Twin, Fair-Use Seating Governance & RFID Automation*

**UCS503: Software Engineering (Project) • Thapar Institute of Engineering & Technology, Patiala**

---

[![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-black?style=for-the-badge&logo=three.js&logoColor=white)](https://threejs.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Python](https://img.shields.io/badge/Python_3.10+-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org)
[![SQLite](https://img.shields.io/badge/SQLite3-07405E?style=for-the-badge&logo=sqlite&logoColor=white)](https://sqlite.org/)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-black?style=for-the-badge&logo=vercel&logoColor=white)](https://libraryos-taupe.vercel.app)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

<br/>

[![Live Production](https://img.shields.io/badge/🌐_Live_Deployment-libraryos--taupe.vercel.app-0070F3?style=for-the-badge&logo=vercel&logoColor=white)](https://libraryos-taupe.vercel.app)

> 🚀 **Live Demo**: Experience the real-time 3D Digital Twin and smart seating operating system online at **[https://libraryos-taupe.vercel.app](https://libraryos-taupe.vercel.app)**


<br/>

<img src="assets/library-3d-preview.png" alt="LibraryOS 3D Digital Twin Preview" width="100%" style="border-radius: 12px; box-shadow: 0 8px 32px rgba(0,0,0,0.3);" />

</div>

---

## 📌 Executive Summary & Project Context

At high-volume academic institutions like the **Central Library of Thapar Institute of Engineering & Technology (TIET)**, students routinely struggle with two critical problems:
1. **Seat Roaming Fatigue**: Students manually wander across multi-story floors searching for an open study space, especially during peak exam periods.
2. **Ghost Seat Reservation ("Seat Hoarding")**: Students leave personal belongings (bags, books, jackets) on tables to hoard spots for hours while attending classes or cafeteria breaks, depriving others of study facilities.

**LibraryOS** transforms library operations through a real-time **IoT-ready 3D Digital Twin & Fair-Use Seating Operating System**. It pairs WebGL spatial rendering with an automated vacancy countdown engine, hardware RFID check-in simulation, integrated book-to-seat routing, and granular administrator governance.

---

## 🚀 Key Features

### 🌐 1. Interactive 3D Digital Twin & 2D Blueprint (Five-Floor Nav)
- **High-Performance 3D Spatial Rendering**: Built with `@react-three/fiber` and Three.js with realistic lighting, procedural furniture, glass discussion pods, architectural pillars, and bookshelves.
- **Dynamic Status Encoding**: Real-time color-coded seating states:
  - 🟢 **Available**: Open for immediate occupancy.
  - 🟡 **Temporary Break**: Grace timer running (15/30 min).
  - 🔴 **Occupied**: In active use.
  - 🟣 **Reserved**: Pre-booked for upcoming research/study slot.
- **Dual Perspective Toggle**: Effortlessly switch between interactive 3D camera navigation and an architectural 2D blueprint layout with precise zone demarcations.

<div align="center">
<img src="assets/library-2d-blueprint.png" alt="LibraryOS 2D Blueprint Mode" width="85%" style="border-radius: 8px; margin: 12px 0;" />
</div>

### ⏱️ 2. Fair-Use & Automated Vacancy Engine
- **Grace Break Permits**: Students leaving for food, washroom, or short discussions can declare a 15-minute or 30-minute temporary break.
- **Autonomous Release Cron**: A background daemon monitors expiration times. If a student fails to return and re-tap within their window, the seat is automatically released and returned to the pool, preventing hoarding.

### 💳 3. Smart RFID / NFC Tap Simulator
- **Hardware Abstraction Layer**: Simulates physical gate or desk-mounted RFID/NFC smartcard readers.
- **Single-Tap Actions**: Tap student ID cards to check-in, initiate a break, or complete check-out with instant audible and visual haptic feedback.

### 📚 4. Book Catalogue & Shelf-to-Desk Navigator
- **OPAC Search Integration**: Search books by title, author, or category.
- **Spatial Shelf Routing**: Maps the exact floor, aisle, and rack of any book, and immediately highlights the nearest open study desk.

### 💬 5. Collaborative Floor Chat & Announcements
- **Localized Floor Channels**: Floor-specific discussion streams allowing students on Floor 1, Floor 2, or Floor 5 to communicate without disturbing physical quiet zones.
- **Librarian Broadcasts**: Direct administrative announcements for library closing warnings, policy reminders, or urgent notifications.

### 🛡️ 6. Librarian / Admin Governance Command Center
- **Live Floor Occupancy Telemetry**: Real-time metrics tracking seat usage percentages, total available spots, and active break counters.
- **Administrative Overrides**: Manual release of reported seats, policy configuration (break duration limits), and audit logs for seat abuse detection.

---

## 🏗️ System Architecture & Engineering Diagrams

### 📐 High-Level Architecture
```mermaid
graph TD
    Client["Client Browser (React 18 + Vite)"]
    State["Zustand / Reactive State"]
    ThreeJS["Three.js 3D Engine & 2D Canvas"]
    
    FastAPI["FastAPI Backend (Python 3.10+)"]
    VacancyEngine["Background Vacancy & Timer Daemon"]
    DB[("SQLite3 Database / Repository")]
    RFID["RFID / NFC Tap Simulator API"]
    
    Client --> State
    State --> ThreeJS
    Client -->|REST & WebSockets| FastAPI
    FastAPI --> VacancyEngine
    FastAPI --> DB
    FastAPI --> RFID
```

### 📊 System Diagrams
- **Gantt Chart (Development Timeline)**:
  ![Gantt Chart](assets/gantt_chart.png)

- **Use Case Diagram**:
  ![Use Case Diagram](assets/use_case_diagram.png)

- **Detailed Design Diagrams**:
  - [Component Diagram](diagrams/ComponentDiagram.md)
  - [Class Diagram](diagrams/ClassDiagram.md)
  - [Deployment Diagram](diagrams/DeploymentDiagram.md)
  - [Activity Diagram](diagrams/ActivityDiagram.md)
  - [Sequence Diagram](diagrams/SequenceDiagram.md)

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend UI / UX** | React 18, Vite, Tailwind CSS, Lucide React, Canvas Confetti |
| **3D Graphics & Canvas** | Three.js, `@react-three/fiber`, `@react-three/drei`, HTML5 Canvas |
| **Backend API** | FastAPI (Python 3.10+), Pydantic v2, Uvicorn, AsyncIO Background Workers |
| **Persistence** | SQLite3 with optimized indexing and relational integrity |
| **Documentation & Reports** | MkDocs Material, IEEE LaTeX Document Suite (Tectonic Engine) |
| **Automation** | PowerShell Automation Scripts (`Start-Library.ps1`) |

---

## 📁 Repository Structure

```text
smart-library-seat-management/
├── .github/                      # CI/CD Workflows and automation
├── api/                          # Vercel Serverless Python entrypoint (FastAPI)
│   ├── index.py                  # Serverless function router & SQLite layer
│   ├── requirements.txt          # Serverless dependencies
│   └── layouts/                  # Bundled 5-floor architectural seat maps
├── assets/                       # Visual assets, branding & preview screenshots
│   ├── library-3d-preview.png    # 3D Digital Twin render preview
│   ├── library-2d-blueprint.png  # 2D Architectural blueprint map
│   ├── tiet-logo.svg             # TIET emblem
│   ├── gantt_chart.png           # Project schedule chart
│   └── use_case_diagram.png      # UML Use Case diagram
├── code/
│   ├── backend/                  # FastAPI microservice
│   │   ├── main.py               # REST API, SQLite models, background timers
│   │   └── requirements.txt      # Python dependencies
│   └── frontend/                 # React 19 + Vite application
│       ├── src/
│       │   ├── components/       # UI & 3D Components
│       │   │   ├── Library3D/    # Three.js 3D digital twin components
│       │   │   ├── InteractiveSeatMap.jsx
│       │   │   ├── BookFinder.jsx
│       │   │   ├── FloorChat.jsx
│       │   │   └── Navbar.jsx
│       │   ├── pages/            # Views (Home, StudentDashboard, AdminDashboard, etc.)
│       │   └── store/            # State management
│       ├── package.json
│       └── vite.config.js
├── diagrams/                     # UML Specifications & architectural design docs
├── docs/                         # MkDocs technical documentation source
├── project-report-final/         # Final Academic Report (LaTeX & Compiled PDF)
│   ├── main.tex                  # Complete LaTeX manuscript
│   ├── main.pdf                  # Compiled Final Report PDF
│   ├── LibraryOS_Final_Report.pdf# Standalone distribution PDF
│   └── LibraryOS_Final_Report_With_Test_Cases.pdf # Comprehensive report with test cases
├── vercel.json                   # Cloud deployment & routing configuration
├── README.md                     # Project documentation overview
└── Start-Library.ps1             # One-click startup script for Windows
```

---

## ⚡ Quickstart & Installation

### 🌐 Option 1: Live Cloud Deployment (Instant)
Access the live production system directly without installing anything locally:
👉 **[https://libraryos-taupe.vercel.app](https://libraryos-taupe.vercel.app)**

---

### Option 2: One-Click Launch (Windows PowerShell)
Run the automated launcher from the project root. It starts the backend API on port `8765` and launches the frontend on port `5175`:

```powershell
.\Start-Library.ps1
```

---

### Option 3: Manual Local Setup

#### 1. Backend Setup
```bash
# Navigate to backend directory
cd code/backend

# Create and activate virtual environment (optional but recommended)
python -m venv venv
# Windows:
venv\Scripts\activate
# Linux/macOS:
source venv/bin/activate

# Install dependencies
pip install fastapi uvicorn pydantic

# Run the API server
uvicorn main:app --host 127.0.0.1 --port 8765 --reload
```
The interactive Swagger API documentation will be available at: `http://127.0.0.1:8765/docs`

#### 2. Frontend Setup
```bash
# Navigate to frontend directory
cd code/frontend

# Install dependencies
npm install

# Run the development server
npm run dev -- --port 5175
```
Open your browser and navigate to: **`http://localhost:5175`**

---

## 📑 Project Report & Deliverables

The complete Software Engineering Final Project Report adhering to standard academic evaluation guidelines has been authored in LaTeX and compiled:
- 📄 **[Download LibraryOS Final Report with Test Cases (PDF)](project-report-final/LibraryOS_Final_Report_With_Test_Cases.pdf)** *(Latest Version with formal test cases, execution logs & verification)*
- 📄 **[Download LibraryOS Final Report (PDF)](project-report-final/LibraryOS_Final_Report.pdf)**
- 📁 Source LaTeX files: `project-report-final/main.tex`

---

## 👥 Engineering Team

**Course**: UCS503: Software Engineering (Project)  
**Institution**: Thapar Institute of Engineering & Technology, Patiala  

| Name | Roll Number | Role |
|---|---|---|
| **Ayush Singh Sikarwar** | `1024030271` | Full-Stack Architecture & 3D WebGL Visualization |
| **Satvik Ganda** | `1024030158` | Backend Services, Fair-Use Timer Engine & Systems Integration |
| **Aryan Bansal** | `1024030204` | Database Modeling, RFID Tap Simulation & Testing |
| **Rishit Parnami** | `1024030270` | UI/UX Design, Documentation & Academic Reporting |

---

## 📜 License

This project is licensed under the [MIT License](LICENSE).

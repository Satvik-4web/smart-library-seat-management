# Component Diagram

The **Component Diagram** illustrates the high-level modular structure of the **Smart Library Seat Management System** and how components interact through interfaces.

---

## 1. Mermaid Code

```mermaid
flowchart TB
    Scanner["🔌 RFID / Barcode Scanner"]

    subgraph ClientLayer["Frontend Component (React / Vite)"]
        UI["🖥️ Interactive Seat Map UI"]
        AuthUI["🔐 Auth & Session Controller"]
        AdminUI["📊 Admin Management Dashboard"]
    end

    subgraph ServerLayer["Backend Components (FastAPI)"]
        Gateway["🌐 API Gateway / Router"]
        SeatMgr["💺 Seat Allocation Engine"]
        TimerMgr["⏱️ 30-Min Break & Release Timer"]
        UserMgr["👥 Student & Auth Service"]
    end

    subgraph DataLayer["Persistence Layer"]
        DB[("🗄️ PostgreSQL Database")]
    end

    Scanner -->|Raw Card Data| UI
    UI <-->|REST API / JSON| Gateway
    AuthUI <-->|REST API| Gateway
    AdminUI <-->|REST API| Gateway

    Gateway --> SeatMgr
    Gateway --> TimerMgr
    Gateway --> UserMgr

    SeatMgr <-->|SQL Queries| DB
    TimerMgr <-->|Status Updates| DB
    UserMgr <-->|Fetch Records| DB
```

---

## 2. PlantUML Code (For Draw.io)

```text
@startuml
package "Client Layer (React / Vite)" {
  component [Interactive Map UI] as UI
  component [Admin Dashboard] as AdminUI
}

package "Backend Engine (FastAPI)" {
  component [API Router] as Router
  component [Seat Allocation Service] as SeatService
  component [Break & Release Timer] as TimerService
  component [Auth Service] as AuthService
}

node "Hardware" {
  [RFID Scanner] as Scanner
}

database "PostgreSQL DB" as DB

Scanner --> UI : Scan Roll No
UI ..> Router : HTTP / REST
AdminUI ..> Router : HTTP / REST

Router --> SeatService
Router --> TimerService
Router --> AuthService

SeatService ..> DB : Read / Update Seats
TimerService ..> DB : Auto-expire Seats
AuthService ..> DB : Verify Student
@enduml
```

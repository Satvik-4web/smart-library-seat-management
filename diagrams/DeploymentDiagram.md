# Deployment Diagram

The **Deployment Diagram** visualizes the physical and execution architecture of the **Smart Library Seat Management System**. It specifies how the software components, runtime execution environments, and databases map onto physical/virtual hardware nodes across network links.

---

## 1. Direct Draw.io File

A native, professionally styled `.drawio` diagram file is implemented and stored at:
- **[`diagrams/DeploymentDiagram.drawio`](DeploymentDiagram.drawio)**

> **How to open in Draw.io:**
> 1. Open [draw.io (app.diagrams.net)](https://app.diagrams.net/) in your web browser.
> 2. Click **File** ➔ **Open From** ➔ **Device...**
> 3. Select `diagrams/DeploymentDiagram.drawio`.
> 4. You will see 3D cube nodes matching standard UML 2.5 hardware topology (matching lecture presentation standards).

---

## 2. Mermaid Render

```mermaid
flowchart TD
    %% Clients
    subgraph ClientTier["Client & Edge Layer"]
        Student["«device»<br/><b>Student Mobile / Laptop</b><br/>Browser (React UI)"]
        Kiosk["«device»<br/><b>Entrance Kiosk Terminal</b><br/>Touch App + RFID Scanner"]
        Admin["«device»<br/><b>Librarian Workstation</b><br/>Admin Portal"]
    end

    %% Network
    NetworkCloud(("«network»<br/><b>Campus Network / Internet</b>"))

    %% Network Bus
    NetworkBus["«network» High-Speed Campus LAN / Gateway Backbone"]

    %% Server Tier
    subgraph ServerTier["Data Center / Server Infrastructure"]
        ProxyServer["«processor»<br/><b>Web & Reverse Proxy Server</b><br/>(Ubuntu Linux / Nginx)"]
        AppServer["«processor»<br/><b>Application Server</b><br/>(Python 3.11 / FastAPI Engine)"]
        DBServer[("«processor»<br/><b>Database Server</b><br/>(PostgreSQL Storage)")]
    end

    %% Connections
    Student -->|HTTPS / Wi-Fi 802.11ac| NetworkCloud
    Kiosk -->|HTTPS / LAN| NetworkCloud
    Admin -->|HTTPS / TLS (Admin Subnet)| NetworkCloud

    NetworkCloud -->|Gateway Route| NetworkBus
    NetworkBus -->|Port 443 / HTTPS| ProxyServer
    ProxyServer -->|Reverse Proxy / Port 8000| AppServer
    AppServer -->|TCP/IP Port 5432 (SQL)| DBServer
```

---

## 3. PlantUML Source Code

You can also import this directly in draw.io (**Arrange ➔ Insert ➔ Advanced ➔ PlantUML...**):

```text
@startuml
skinparam node {
  BackgroundColor White
  BorderColor Black
}

node "<<device>>\nStudent Mobile / Laptop" as studentDevice {
  artifact "Web Browser\n(React UI)" as studentApp
}

node "<<device>>\nLibrary Entrance Kiosk" as kioskNode {
  node "RFID / Barcode Scanner" as scanner
  artifact "Kiosk Touch App" as kioskApp
}

node "<<device>>\nLibrarian / Admin PC" as adminNode {
  artifact "Web Browser\n(Admin Panel)" as adminApp
}

cloud "Campus Network / Internet\n«network»" as network

node "<<network>>\nCampus LAN / Gateway Bus" as bus

node "<<processor>>\nWeb & Reverse Proxy Server" as proxyServer {
  component "Nginx Reverse Proxy" as nginx
}

node "<<processor>>\nApplication Server" as appServer {
  artifact "FastAPI Backend Engine" as backend
  component "Seat Allocator & 30m Timer" as timerEngine
}

node "<<processor>>\nDatabase Server" as dbServer {
  database "PostgreSQL Database\n(Seats, Users, Logs)" as db
}

' Connections
scanner --> kioskApp : "USB Serial"
studentApp -- network : "HTTPS / Wi-Fi"
kioskApp -- network : "HTTPS / LAN"
adminApp -- network : "HTTPS / LAN"

network -- bus : "Gateway / Firewall"
bus -- proxyServer : "Port 443 (HTTPS)"
proxyServer -- backend : "Port 8000 / HTTP"
backend -- db : "TCP/IP : 5432 (SQL)"
@enduml
```

---

## 4. Hardware Node Topology Specifications

| Node | Stereotype | Hardware / OS | Deployed Artifacts | Protocols & Port |
| :--- | :--- | :--- | :--- | :--- |
| **Student Mobile / PC** | `«device»` | iOS / Android / Windows | React 18 Web SPA | HTTPS (443) via Campus Wi-Fi |
| **Library Kiosk Terminal** | `«device»` | Touchscreen All-in-One PC | Check-in UI + RFID Driver | HTTPS / REST, USB 2.0 Serial |
| **Librarian Admin PC** | `«device»` | Desktop PC | Admin Web Portal | HTTPS (Admin Subnet) |
| **Reverse Proxy Server** | `«processor»` | Ubuntu Server / Nginx | Static Web SPA Bundle, SSL certs | Port 80, 443 |
| **Application Server** | `«processor»` | Python 3.11 Runtime | FastAPI App, 30m Auto-Release Timer | Port 8000 (Internal Uvicorn) |
| **Database Server** | `«processor»` | Dedicated DB Host | PostgreSQL Relational DB | TCP/IP Port 5432 |

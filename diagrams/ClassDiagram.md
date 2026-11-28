# Class Diagram

The **Class Diagram** represents the static object-oriented structure of the **Smart Library Seat Management System**.

---

## 1. Mermaid Code

```mermaid
classDiagram
    class User {
        <<abstract>>
        +String userId
        +String name
        +String email
        +login() Boolean
    }

    class Student {
        +String rollNumber
        +String department
        +scanID() Session
        +selectSeat(seatId) Boolean
        +requestBreak() void
        +endSession() void
    }

    class Admin {
        +String adminId
        +managePolicies() void
        +overrideSeat(seatId) void
        +viewReports() Report
    }

    class Seat {
        +String seatId
        +String status
        +Boolean hasPowerSocket
        +updateStatus(newStatus) void
    }

    class Zone {
        +String zoneId
        +String zoneName
        +int floorNumber
        +getAvailableSeatsCount() int
    }

    class Session {
        +String sessionId
        +DateTime startTime
        +DateTime endTime
        +DateTime breakStartTime
        +String status
        +isBreakExpired() Boolean
    }

    User <|-- Student
    User <|-- Admin
    Student "1" --> "0..1" Session : initiates
    Session "1" --> "1" Seat : allocates
    Zone "1" *-- "*" Seat : contains
```

---

## 2. PlantUML Code (For Draw.io)

```text
@startuml
abstract class User {
  + userId : String
  + name : String
  + email : String
}

class Student {
  + rollNumber : String
  + department : String
  + selectSeat()
  + requestBreak()
}

class Admin {
  + adminId : String
  + overrideSeat()
}

class Seat {
  + seatId : String
  + status : String
  + hasPowerSocket : Boolean
}

class Zone {
  + zoneId : String
  + zoneName : String
  + floorNumber : int
}

class Session {
  + sessionId : String
  + startTime : DateTime
  + breakStartTime : DateTime
  + status : String
}

User <|-- Student
User <|-- Admin
Student "1" -- "0..1" Session : initiates >
Session "1" -- "1" Seat : occupies >
Zone "1" *-- "*" Seat : contains
@enduml
```

# 🔍 Lost & Found Portal

A full-stack Lost & Found web application built with **React (Vite)** on the frontend and **Spring Boot + MongoDB** on the backend.

---

## 📁 Project Structure

```
lost-found-portal/
├── backend/                          # Spring Boot application
│   ├── pom.xml
│   └── src/main/java/com/lostfound/
│       ├── LostFoundApplication.java
│       ├── config/
│       │   └── CorsConfig.java
│       ├── controller/
│       │   └── ItemController.java
│       ├── exception/
│       │   ├── GlobalExceptionHandler.java
│       │   └── ItemNotFoundException.java
│       ├── model/
│       │   ├── Item.java
│       │   ├── ItemRequest.java
│       │   └── ItemStatus.java
│       ├── repository/
│       │   └── ItemRepository.java
│       └── service/
│           ├── ItemService.java
│           └── ItemServiceImpl.java
│
└── frontend/                         # React + Vite application
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── index.css
        ├── components/
        │   ├── EmptyState.jsx / .css
        │   ├── ItemCard.jsx / .css
        │   ├── ItemForm.jsx / .css
        │   ├── Navbar.jsx / .css
        │   ├── SearchBar.jsx / .css
        │   ├── SkeletonCard.jsx / .css
        │   └── StatsBar.jsx / .css
        ├── hooks/
        │   ├── useDebounce.js
        │   └── useItems.js
        ├── pages/
        │   ├── AddItemPage.jsx
        │   ├── EditItemPage.jsx
        │   ├── FormPage.css
        │   ├── HomePage.jsx / .css
        │   └── NotFoundPage.jsx / .css
        └── services/
            └── itemService.js
```

---

## 🚀 Getting Started

### Prerequisites

| Tool | Version |
|------|---------|
| Java | 17+ |
| Maven | 3.8+ |
| Node.js | 18+ |
| MongoDB | 6+ (local or Atlas) |

---

### 1. Start MongoDB

**Local:**
```bash
mongod --dbpath /data/db
```

**Docker:**
```bash
docker run -d -p 27017:27017 --name mongodb mongo:6
```

**MongoDB Atlas:** Update `application.properties` with your connection string:
```properties
spring.data.mongodb.uri=mongodb+srv://<user>:<pass>@cluster.mongodb.net/lostfounddb
```

---

### 2. Run the Backend

```bash
cd backend
mvn spring-boot:run
```

The API will be available at: **http://localhost:8080**

---

### 3. Run the Frontend

```bash
cd frontend
npm install
npm run dev
```

The app will be available at: **http://localhost:5173**

---

## 🔌 REST API Reference

Base URL: `http://localhost:8080/api`

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/items` | Fetch all items |
| `GET` | `/items?keyword=bag&status=LOST` | Search with filters |
| `GET` | `/items/{id}` | Get item by ID |
| `POST` | `/items` | Create new item |
| `PUT` | `/items/{id}` | Update item |
| `DELETE` | `/items/{id}` | Delete item |

### Request Body (POST / PUT)

```json
{
  "title": "Black Leather Wallet",
  "description": "Lost near Central Station, contains ID cards",
  "category": "Wallet",
  "location": "Central Station",
  "status": "LOST",
  "contact": "john@example.com"
}
```

### Item Status Values
- `LOST`
- `FOUND`

### Query Parameters for GET /items
| Param | Type | Description |
|-------|------|-------------|
| `keyword` | string | Search title, description, location |
| `status` | string | Filter by `LOST` or `FOUND` |

---

## ✨ Features

### Core
- ✅ Browse all lost & found items
- ✅ Report a new lost/found item with full form validation
- ✅ Edit existing item reports
- ✅ Delete items (with confirmation step)
- ✅ Status badge — LOST (red) / FOUND (green)

### Advanced
- ✅ Live search with debouncing (400ms)
- ✅ Filter by status and category
- ✅ Stats bar (total / lost / found counts)
- ✅ Skeleton loading states
- ✅ Toast notifications (success / error / loading)
- ✅ Full error handling (API errors, 404, network)
- ✅ Responsive design (mobile + desktop)
- ✅ Accessible forms with field-level validation

---

## 🏗️ Architecture

### Backend (Clean Architecture)

```
HTTP Request
    ↓
ItemController       ← handles routing, request/response
    ↓
ItemService          ← interface (contract)
    ↓
ItemServiceImpl      ← business logic
    ↓
ItemRepository       ← MongoDB queries (Spring Data)
    ↓
MongoDB
```

### Frontend (Component Architecture)

```
App.jsx (Router)
├── Navbar
└── Pages
    ├── HomePage
    │   ├── StatsBar
    │   ├── SearchBar
    │   └── ItemCard[]  (or SkeletonGrid / EmptyState)
    ├── AddItemPage
    │   └── ItemForm
    └── EditItemPage
        └── ItemForm
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, React Router v6 |
| HTTP Client | Axios |
| Notifications | react-hot-toast |
| Icons | lucide-react |
| Backend | Spring Boot 3.2, Java 17 |
| Database | MongoDB (Spring Data MongoDB) |
| Boilerplate | Lombok |
| Validation | Jakarta Bean Validation |
| Build | Maven |

---

## 🔧 Configuration

### Backend (`application.properties`)
```properties
spring.data.mongodb.uri=mongodb://localhost:27017/lostfounddb
server.port=8080
```

### Frontend (`vite.config.js`)
The Vite dev server proxies `/api` requests to `http://localhost:8080`, so no CORS issues during development.

---

## 🚢 Production Build

### Frontend
```bash
cd frontend
npm run build
# Output in frontend/dist/
```

### Backend
```bash
cd backend
mvn clean package
java -jar target/lost-found-portal-1.0.0.jar
```

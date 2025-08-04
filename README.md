# 🐔 Rubber Chickens Collection App

This is a microservices-based backend application for managing a massive photo collection of rubber chickens. It supports image uploads, metadata storage, duplicate detection, and is containerized for cross-platform development.

---

## 📦 Microservices Overview

| Service            | Port | Description                                   |
|--------------------|------|-----------------------------------------------|
| `image-service`    | 4000 | Upload image files, check duplicates          |
| `metadata-service` | 4001 | Store & retrieve metadata (title, tags, etc.) |
| `duplicate-service`| 4002 | Checks if image file already exists           |
| `mongo`            | 27017| MongoDB for metadata and hash storage         |

---

## 🚀 Getting Started

### ✅ Prerequisites

- [Docker](https://www.docker.com/products/docker-desktop)
- [Node.js](https://nodejs.org/) (for development/testing)
- [VS Code](https://code.visualstudio.com/) (optional)

---

### 🛠️ Setup & Run

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd rubber-chickens-full

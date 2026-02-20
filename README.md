### Backend => [here](https://github.com/haetamm/open-api-music/tree/musweb/)

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).


## 📋 Project Setup

### Prerequisites
- Docker & Docker Compose installed
- Node.js 22+ (if running locally without Docker)

### 1. **Initial Setup**

Clone the repository:
```sh
git clone <repository-url>
cd musweb
```

### 2. **Create Environment File**

Copy and edit the environment file:
```sh
cp .env.example .env
```

Edit `.env` with your configuration:
```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000
API_BASE_URL=http://host.docker.internal:5000
NEXT_PUBLIC_ALLOWED_ORIGINS=http://localhost:3000
NEXT_PUBLIC_ALLOWED_ORIGINS=http://localhost:3000,http://10.219.157.178:3000

# FIREBASE CONFIGURATION
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=
```

---

## 🐳 Development Setup (With Docker) - RECOMMENDED

### 1. **Start Docker Containers**

Build and start the containers:
```sh
docker-compose -f docker-compose.dev.yml up --build
```

---

## 🏗️ Production Setup (With Docker) - RECOMMENDED

### 1. **Start Docker Containers**

Build and start the containers:
```sh
docker-compose -f docker-compose.prod.yml up --build
```

---

## **Access the Application**

Open your browser and go to:
- **Open**: [http://localhost:3000](http://localhost:3000) with your browser to see the result.

---

**Happy Coding! 🚀**

<br>

<div align="center">
  <img src="screenshots/home-page.jpg" alt="Screenshot 1" style="max-width:100%; height:auto; border:1px solid #ddd; border-radius:8px;">
</div>

<br>

<div align="center">
  <img src="screenshots/playlist-page.jpg" alt="Screenshot 2" style="max-width:100%; height:auto; border:1px solid #ddd; border-radius:8px;">
</div>

<br>

<div align="center">
  <img src="screenshots/library-page.jpg" alt="Screenshot 2" style="max-width:100%; height:auto; border:1px solid #ddd; border-radius:8px;">
</div>

<br>

<div align="center">
  <img src="screenshots/detail-page.jpg" alt="Screenshot 2" style="max-width:100%; height:auto; border:1px solid #ddd; border-radius:8px;">
</div>

<br>

<div align="center">
  <img src="screenshots/search-page.jpg" alt="Screenshot 2" style="max-width:100%; height:auto; border:1px solid #ddd; border-radius:8px;">
</div>

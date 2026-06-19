# Airbnb Clone (Fullstack Web Application)

A fullstack Airbnb-style platform built with **Next.js 14, Django, Django REST Framework, and Docker**.  
It features a modern booking system, authentication, real-time communication, and a responsive UI.

---

## Tech Stack

### Frontend
- Next.js 14 (App Router)
- React
- Tailwind CSS

### Backend
- Django
- Django REST Framework
- Django Allauth (authentication)
- WebSockets for real-time features

### Infrastructure
- Docker & Docker Compose
- PostgreSQL

---

## Features

- Responsive UI built with Tailwind CSS
- Email-based authentication system
- Property listing and booking system
- Image upload support via API
- Date selection with `react-date-range`
- Real-time chat functionality using WebSockets
- Containerized development setup with Docker

---

## Getting Started

### Requirements
- Node.js
- Docker & Docker Compose

---

### Run the backend and database

```bash
docker compose up --build
```

---

### Run the frontend

```bash
npm install
npm run dev
```

---

### Open the app
```text
http://localhost:3000
```

---

### Architecture Overview
# Frontend communicates with backend via REST API
# Django handles authentication, business logic, and data storage
# PostgreSQL used for persistent data
# WebSockets enable real-time messaging
# Docker ensures consistent local development environment

---

### Environment Setup

# Create a .env file where required for:

# Database credentials
# Django secret key
# API base URLs
# Any third-party service keys
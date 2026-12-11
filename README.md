# EduVerse LMS – Online Learning Management System

A modern, web-based LMS prototype demonstrating all requested features. Built for heavy-load readiness with clear paths to production-scale architecture.

## Features Implemented (Interactive Prototype)

1. **Dashboard** – Live statistics, charts (Chart.js), recent activity.
2. **Digital Classroom** – Local camera/mic (WebRTC getUserMedia), screen sharing, collaborative whiteboard (HTML5 Canvas), attendance marking.
3. **Assessment Space** – Question Bank, auto-generated quizzes (MCQ + open-ended), teacher criteria simulation.
4. **Online Library** – Search via Open Library API (Internet Archive), book covers, category filters, upload simulation. Ready for Google Books / Archive.org integration.
5. **Support System** – Query/ticket submission, FAQ accordion, live chat simulation.

## How to Run

Open any HTML file in a modern browser (Chrome recommended for full media features):

```bash
# Serve locally for best results (camera, fetch APIs)
cd artifacts
python3 -m http.server 8080
# Then visit http://localhost:8080
```

Or simply open `index.html` directly.

## Production Architecture (Recommended for Heavy Loads & Streaming)

### Frontend
- **React / Next.js** or Vue (current is vanilla for zero-build demo)
- Tailwind CSS or component library
- Progressive Web App (PWA) for desktop-like experience + offline support

### Backend
- **Node.js + NestJS** or FastAPI (Python)
- PostgreSQL (ACID for grades, enrollments, attendance)
- Redis (caching, sessions, real-time presence)
- Message queue (RabbitMQ / Kafka) for high-volume events

### Real-Time Classroom (Critical for Streaming)
- **WebRTC** with Selective Forwarding Unit (SFU)
  - Recommended: **LiveKit**, **mediasoup**, or **MiroTalk SFU** (open-source, includes whiteboard, screen share, recording)
  - Hybrid: WebRTC for interactive (teacher + small groups), LL-HLS/CMAF for large lecture halls (1000+ students)
- TURN/STUN servers for connectivity
- Server-side recording via FFmpeg from SFU

### Library
- Open Library API + Internet Archive (already integrated in demo)
- Google Books API (free with API key)
- Own storage (S3-compatible) for uploaded PDFs/ePubs
- Full-text search (Elasticsearch or OpenSearch)

### Scalability
- CDN for static assets and recorded videos
- Horizontal scaling of API and SFU nodes
- Auto-scaling groups + load balancers
- Monitoring: Prometheus + Grafana

### Security & Auth
- JWT / OIDC / SSO
- Role-based access (Teacher, Student, Admin)
- Proctoring hooks for assessments

## Next Steps for Full Production
1. Add authentication & user roles.
2. Replace mock data with real PostgreSQL + REST/GraphQL API.
3. Integrate LiveKit or MiroTalk for multi-user classroom.
4. Add file storage (AWS S3 / MinIO) for books and recordings.
5. Implement AI features (auto-grading open-ended, recommendations).
6. Wrap as Electron / Tauri desktop app if native desktop is required.
7. Deploy on Kubernetes or managed cloud (AWS/GCP/Azure).

## Tech Credits
- Chart.js for dashboard charts
- Open Library / Internet Archive APIs for book search
- WebRTC browser APIs for classroom media
- Tailwind-inspired custom CSS

**This prototype is fully functional for demonstration. All interactive elements work in the browser.**

# Krishi Marketplace - Project Setup Guide

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (v6 or higher)
- Redis (v7 or higher) - Optional, for caching
- Docker & Docker Compose (optional, for containerized setup)

### Installation

1. **Clone the repository** (if applicable)
```bash
git clone <repository-url>
cd krishi
```

2. **Install dependencies**
```bash
npm run install:all
```

3. **Set up environment variables**
```bash
# Backend
cp backend/.env.example backend/.env
# Edit backend/.env with your configuration

# Frontend
cp frontend/.env.example frontend/.env
# Edit frontend/.env with your configuration
```

4. **Start with Docker (Recommended)**
```bash
docker-compose up -d
```

5. **Or start manually**
```bash
# Start MongoDB and Redis (if using)
# Then start backend and frontend
npm run dev
```

## 📁 Project Structure

```
krishi/
├── backend/                 # Backend API (Node.js/Express)
│   ├── src/
│   │   ├── controllers/    # Route controllers
│   │   ├── models/         # Database models
│   │   ├── routes/         # API routes
│   │   ├── middleware/     # Custom middleware
│   │   ├── services/       # Business logic
│   │   ├── utils/          # Utility functions
│   │   └── config/         # Configuration files
│   ├── database/           # Database migrations and seeds
│   └── tests/              # Backend tests
│
├── frontend/               # Web Frontend (React)
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   ├── store/          # State management
│   │   └── utils/          # Utility functions
│   └── public/             # Static files
│
├── mobile/                 # Mobile App (React Native)
│   ├── src/
│   │   ├── screens/        # App screens
│   │   ├── components/     # Reusable components
│   │   ├── navigation/     # Navigation setup
│   │   └── services/       # API services
│   └── assets/             # Images, fonts, etc.
│
├── docs/                   # Documentation
│   ├── API.md             # API documentation
│   └── DEPLOYMENT.md      # Deployment guide
│
└── docker-compose.yml      # Docker setup
```

## 🔧 Development

### Backend Development
```bash
cd backend
npm run dev          # Start development server
npm test             # Run tests
npm run migrate      # Run database migrations
npm run seed         # Seed database
```

### Frontend Development
```bash
cd frontend
npm start            # Start development server
npm test             # Run tests
npm run build        # Build for production
```

### Mobile Development
```bash
cd mobile
npm start            # Start Metro bundler
npm run android      # Run on Android
npm run ios          # Run on iOS
```

## 📊 Database Setup

### Using Docker
```bash
docker-compose up -d mongodb
```

### Manual Setup
1. Install and start MongoDB
2. Create database (or it will be created automatically)
3. Run migrations/seeds:
```bash
cd backend
npm run migrate
npm run seed
```

## 🔐 Environment Variables

### Backend (.env)
```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/krishi_db
REDIS_URL=redis://localhost:6379
JWT_SECRET=your_secret_key
JWT_REFRESH_SECRET=your_refresh_secret
OTP_SERVICE_API_KEY=your_otp_api_key
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
CORS_ORIGIN=http://localhost:3000
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_GOOGLE_MAPS_API_KEY=your_google_maps_key
```

## 🧪 Testing

```bash
# Run all tests
npm test

# Run backend tests
cd backend && npm test

# Run frontend tests
cd frontend && npm test
```

## 📝 API Documentation

API documentation is available at:
- Development: `http://localhost:5000/api-docs`
- Swagger UI: `http://localhost:5000/swagger`

## 🚢 Deployment

See `docs/DEPLOYMENT.md` for detailed deployment instructions.

## 📚 Documentation

- [Technical Architecture](./TECHNICAL_ARCHITECTURE.md)
- [Project Phases](./PROJECT_PHASES.md)
- [Project Proposal](./PROJECT_PROPOSAL.md)
- [Market Research](./MARKET_RESEARCH.md)

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Write/update tests
4. Submit a pull request

## 📄 License

[Your License Here]

---

**Status**: Phase 1-2 (Planning & Design)  
**Last Updated**: 2024


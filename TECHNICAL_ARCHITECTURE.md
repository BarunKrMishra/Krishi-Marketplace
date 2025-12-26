# Technical Architecture Document
## Farmer-Consumer Marketplace Platform

**Version:** 1.0  
**Date:** 2024

---

## **1. TECHNOLOGY STACK**

### Backend
- **Runtime**: Node.js (v18+)
- **Framework**: Express.js
- **Language**: JavaScript/TypeScript
- **Database**: PostgreSQL (v14+)
- **ORM**: Prisma / Sequelize
- **Cache**: Redis
- **File Storage**: AWS S3 / Cloudinary

### Frontend (Web)
- **Framework**: React.js (v18+)
- **Language**: TypeScript
- **State Management**: Redux Toolkit / Zustand
- **UI Library**: Material-UI / Ant Design
- **Routing**: React Router
- **HTTP Client**: Axios

### Mobile App
- **Framework**: React Native (v0.72+)
- **Language**: TypeScript
- **Navigation**: React Navigation
- **State Management**: Redux Toolkit
- **UI Library**: React Native Paper / NativeBase

### Infrastructure
- **Cloud Provider**: AWS / Azure
- **Containerization**: Docker
- **CI/CD**: GitHub Actions
- **Monitoring**: Sentry, CloudWatch
- **API Gateway**: AWS API Gateway / Express

### Third-Party Services
- **SMS/OTP**: Twilio / MSG91
- **Payment Gateway**: Razorpay / Paytm
- **Maps**: Google Maps API
- **Push Notifications**: Firebase Cloud Messaging
- **Analytics**: Google Analytics, Mixpanel

---

## **2. SYSTEM ARCHITECTURE**

### High-Level Architecture
```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Mobile    │     │     Web     │     │    Admin    │
│     App     │────▶│   Frontend  │────▶│    Panel    │
└─────────────┘     └─────────────┘     └─────────────┘
       │                   │                   │
       └───────────────────┴───────────────────┘
                           │
                  ┌────────▼────────┐
                  │   API Gateway   │
                  │   (Express.js)  │
                  └────────┬────────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
┌───────▼──────┐  ┌────────▼────────┐  ┌─────▼──────┐
│  PostgreSQL  │  │     Redis       │  │   AWS S3   │
│   Database   │  │     Cache       │  │   Storage  │
└──────────────┘  └─────────────────┘  └────────────┘
```

### Microservices Architecture (Future)
- **Auth Service**: Authentication & Authorization
- **User Service**: User management
- **Listing Service**: Crop listings management
- **Message Service**: Chat functionality
- **Search Service**: Search and filtering
- **Admin Service**: Admin operations
- **Notification Service**: Push notifications, SMS, Email

---

## **3. DATABASE SCHEMA**

### Users Table
```sql
CREATE TABLE users (
    user_id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('farmer', 'buyer', 'admin')),
    phone_number VARCHAR(15) UNIQUE NOT NULL,
    email VARCHAR(255),
    location_district VARCHAR(100),
    location_state VARCHAR(100),
    location_pincode VARCHAR(10),
    profile_image_url TEXT,
    is_verified BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_phone ON users(phone_number);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_location ON users(location_state, location_district);
```

### Listings Table
```sql
CREATE TABLE listings (
    listing_id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    crop_name VARCHAR(255) NOT NULL,
    crop_category VARCHAR(100),
    quantity DECIMAL(10, 2) NOT NULL,
    quantity_unit VARCHAR(20) DEFAULT 'kg',
    price_per_unit DECIMAL(10, 2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'INR',
    description TEXT,
    image_urls JSONB DEFAULT '[]',
    location_district VARCHAR(100),
    location_state VARCHAR(100),
    location_pincode VARCHAR(10),
    delivery_method VARCHAR(50) CHECK (delivery_method IN ('buyer_pickup', 'farmer_delivery', 'both')),
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'active', 'sold', 'expired', 'rejected')),
    admin_approved BOOLEAN DEFAULT FALSE,
    admin_approved_at TIMESTAMP,
    admin_approved_by INTEGER REFERENCES users(user_id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP
);

CREATE INDEX idx_listings_user ON listings(user_id);
CREATE INDEX idx_listings_status ON listings(status);
CREATE INDEX idx_listings_location ON listings(location_state, location_district);
CREATE INDEX idx_listings_crop ON listings(crop_name);
CREATE INDEX idx_listings_approved ON listings(admin_approved, status);
CREATE INDEX idx_listings_created ON listings(created_at DESC);
```

### Messages Table
```sql
CREATE TABLE messages (
    message_id SERIAL PRIMARY KEY,
    listing_id INTEGER REFERENCES listings(listing_id) ON DELETE CASCADE,
    sender_id INTEGER NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    receiver_id INTEGER NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    message_content TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_messages_listing ON messages(listing_id);
CREATE INDEX idx_messages_sender ON messages(sender_id);
CREATE INDEX idx_messages_receiver ON messages(receiver_id);
CREATE INDEX idx_messages_conversation ON messages(sender_id, receiver_id, listing_id);
```

### Saved Listings Table
```sql
CREATE TABLE saved_listings (
    saved_id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    listing_id INTEGER NOT NULL REFERENCES listings(listing_id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, listing_id)
);

CREATE INDEX idx_saved_user ON saved_listings(user_id);
CREATE INDEX idx_saved_listing ON saved_listings(listing_id);
```

### Reports Table
```sql
CREATE TABLE reports (
    report_id SERIAL PRIMARY KEY,
    listing_id INTEGER REFERENCES listings(listing_id) ON DELETE CASCADE,
    user_id INTEGER REFERENCES users(user_id) ON DELETE CASCADE,
    reported_user_id INTEGER REFERENCES users(user_id) ON DELETE CASCADE,
    reason VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed', 'resolved', 'dismissed')),
    reviewed_by INTEGER REFERENCES users(user_id),
    reviewed_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_reports_listing ON reports(listing_id);
CREATE INDEX idx_reports_status ON reports(status);
CREATE INDEX idx_reports_user ON reports(user_id);
```

### OTP Verification Table
```sql
CREATE TABLE otp_verifications (
    otp_id SERIAL PRIMARY KEY,
    phone_number VARCHAR(15) NOT NULL,
    otp_code VARCHAR(6) NOT NULL,
    is_verified BOOLEAN DEFAULT FALSE,
    expires_at TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_otp_phone ON otp_verifications(phone_number);
CREATE INDEX idx_otp_expires ON otp_verifications(expires_at);
```

---

## **4. API DESIGN**

### Authentication Endpoints
```
POST   /api/auth/send-otp          - Send OTP to phone number
POST   /api/auth/verify-otp         - Verify OTP and login/register
POST   /api/auth/refresh-token      - Refresh JWT token
POST   /api/auth/logout             - Logout user
GET    /api/auth/me                 - Get current user profile
```

### User Endpoints
```
GET    /api/users/:user_id          - Get user profile
PATCH  /api/users/:user_id          - Update user profile
POST   /api/users/:user_id/verify   - Verify user account
```

### Listing Endpoints
```
POST   /api/listings                - Create new listing (Farmer)
GET    /api/listings                - Get all listings (with filters)
GET    /api/listings/:listing_id    - Get listing details
PATCH  /api/listings/:listing_id    - Update listing (Farmer)
DELETE /api/listings/:listing_id    - Delete listing (Farmer)
GET    /api/listings/my-listings    - Get farmer's listings
PATCH  /api/listings/:id/sold       - Mark listing as sold
PATCH  /api/listings/:id/approve   - Approve listing (Admin)
PATCH  /api/listings/:id/reject    - Reject listing (Admin)
```

### Search Endpoints
```
GET    /api/listings/search         - Search listings with filters
GET    /api/listings/nearby         - Get nearby listings
GET    /api/listings/categories     - Get crop categories
```

### Message Endpoints
```
POST   /api/messages                - Send message
GET    /api/messages                - Get conversations
GET    /api/messages/:conversation_id - Get conversation messages
PATCH  /api/messages/:message_id/read - Mark message as read
```

### Saved Listings Endpoints
```
POST   /api/saved-listings          - Save a listing
DELETE /api/saved-listings/:id      - Unsave a listing
GET    /api/saved-listings          - Get saved listings
```

### Report Endpoints
```
POST   /api/reports                 - Report listing/user
GET    /api/reports                 - Get all reports (Admin)
PATCH  /api/reports/:id/status      - Update report status (Admin)
```

### Admin Endpoints
```
GET    /api/admin/dashboard         - Admin dashboard stats
GET    /api/admin/users             - Get all users
GET    /api/admin/listings          - Get all listings with filters
GET    /api/admin/reports           - Get all reports
```

---

## **5. SECURITY DESIGN**

### Authentication & Authorization
- **JWT Tokens**: Access token (15 min) + Refresh token (7 days)
- **OTP Verification**: 6-digit OTP, expires in 10 minutes
- **Role-Based Access Control (RBAC)**: farmer, buyer, admin
- **Password Hashing**: bcrypt (if password auth added)

### Data Security
- **HTTPS**: All API communications encrypted
- **Input Validation**: Joi/Zod schema validation
- **SQL Injection Prevention**: Parameterized queries (ORM)
- **XSS Prevention**: Input sanitization
- **CORS**: Configured for specific origins

### API Security
- **Rate Limiting**: Express rate-limiter
- **API Keys**: For third-party integrations
- **Request Validation**: Middleware for all endpoints
- **Error Handling**: No sensitive data in error messages

---

## **6. DEPLOYMENT ARCHITECTURE**

### Development Environment
- **Local Development**: Docker Compose
- **Database**: PostgreSQL (Docker)
- **Cache**: Redis (Docker)
- **File Storage**: Local filesystem

### Production Environment
- **Backend**: AWS EC2 / ECS / Lambda
- **Database**: AWS RDS (PostgreSQL)
- **Cache**: AWS ElastiCache (Redis)
- **File Storage**: AWS S3
- **CDN**: CloudFront
- **Load Balancer**: Application Load Balancer

### CI/CD Pipeline
```
Code Push → GitHub → GitHub Actions
  ├─ Run Tests
  ├─ Build Docker Image
  ├─ Push to Container Registry
  └─ Deploy to Staging/Production
```

---

## **7. SCALABILITY CONSIDERATIONS**

### Database
- **Indexing**: Strategic indexes on frequently queried columns
- **Connection Pooling**: pgBouncer
- **Read Replicas**: For read-heavy operations
- **Partitioning**: For large tables (future)

### Caching Strategy
- **Redis Cache**: 
  - User sessions
  - Frequently accessed listings
  - Search results
  - API response caching

### Load Balancing
- **Horizontal Scaling**: Multiple backend instances
- **Load Balancer**: Distribute traffic
- **Auto Scaling**: Based on CPU/memory usage

### CDN
- **Static Assets**: Images, CSS, JS
- **API Responses**: Cacheable responses

---

## **8. MONITORING & LOGGING**

### Application Monitoring
- **Error Tracking**: Sentry
- **Performance Monitoring**: New Relic / Datadog
- **Uptime Monitoring**: Pingdom / UptimeRobot

### Logging
- **Application Logs**: Winston / Pino
- **Access Logs**: Morgan
- **Error Logs**: Centralized error logging
- **Log Aggregation**: CloudWatch / ELK Stack

### Metrics
- **API Response Times**: Track endpoint performance
- **Database Query Times**: Slow query logging
- **User Activity**: Track user engagement
- **Business Metrics**: Transactions, listings, users

---

## **9. BACKUP & DISASTER RECOVERY**

### Database Backups
- **Daily Backups**: Automated RDS snapshots
- **Retention**: 30 days
- **Point-in-Time Recovery**: Enabled

### File Storage Backups
- **S3 Versioning**: Enabled
- **Cross-Region Replication**: For critical data

### Disaster Recovery Plan
- **RTO (Recovery Time Objective)**: 4 hours
- **RPO (Recovery Point Objective)**: 1 hour
- **Backup Testing**: Monthly

---

## **10. DEVELOPMENT GUIDELINES**

### Code Standards
- **ESLint**: Code linting
- **Prettier**: Code formatting
- **TypeScript**: Type safety (optional)
- **Git Hooks**: Pre-commit hooks

### Testing Strategy
- **Unit Tests**: Jest
- **Integration Tests**: Supertest
- **E2E Tests**: Cypress / Playwright
- **Test Coverage**: Minimum 70%

### Documentation
- **API Documentation**: Swagger/OpenAPI
- **Code Comments**: JSDoc
- **README**: Setup instructions
- **Architecture Docs**: This document

---

**Document Status**: Draft  
**Last Updated**: 2024  
**Next Review**: After Phase 2 completion


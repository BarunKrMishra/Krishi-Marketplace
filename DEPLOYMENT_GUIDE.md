# Deployment Guide
## Krishi Marketplace Platform

**Version**: 1.0.0  
**Date**: 2024

---

## **PRODUCTION DEPLOYMENT**

### Prerequisites
- Node.js 18+ installed
- PostgreSQL 14+ installed
- Redis 7+ installed (optional for caching)
- AWS/Azure/GCP account (for cloud deployment)
- Domain name (optional)
- SSL certificate (for HTTPS)

---

## **DEPLOYMENT OPTIONS**

### Option 1: Docker Deployment (Recommended)

#### 1. Build Docker Images
```bash
# Build backend
cd backend
docker build -t krishi-backend:latest .

# Build frontend
cd ../frontend
docker build -t krishi-frontend:latest .
```

#### 2. Update docker-compose.yml for Production
```yaml
version: '3.8'

services:
  postgres:
    image: postgres:14-alpine
    environment:
      POSTGRES_USER: ${DB_USER}
      POSTGRES_PASSWORD: ${DB_PASSWORD}
      POSTGRES_DB: ${DB_NAME}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    restart: always

  redis:
    image: redis:7-alpine
    volumes:
      - redis_data:/data
    restart: always

  backend:
    build: ./backend
    environment:
      NODE_ENV: production
      DATABASE_URL: postgresql://${DB_USER}:${DB_PASSWORD}@postgres:5432/${DB_NAME}
      REDIS_URL: redis://redis:6379
      JWT_SECRET: ${JWT_SECRET}
      PORT: 5000
    ports:
      - "5000:5000"
    depends_on:
      - postgres
      - redis
    restart: always

  frontend:
    build: ./frontend
    environment:
      REACT_APP_API_URL: ${API_URL}
    ports:
      - "80:80"
    depends_on:
      - backend
    restart: always

volumes:
  postgres_data:
  redis_data:
```

#### 3. Deploy
```bash
docker-compose -f docker-compose.prod.yml up -d
```

---

### Option 2: Cloud Platform Deployment

#### AWS Deployment

1. **EC2 Instance Setup**
```bash
# Install Node.js
curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash -
sudo yum install -y nodejs

# Install PostgreSQL
sudo yum install postgresql14-server

# Install PM2
sudo npm install -g pm2
```

2. **RDS Database Setup**
- Create PostgreSQL RDS instance
- Configure security groups
- Get connection string

3. **S3 Setup** (for image storage)
- Create S3 bucket
- Configure CORS
- Set up IAM user with S3 access

4. **Deploy Backend**
```bash
cd backend
npm install --production
pm2 start src/server.js --name krishi-backend
pm2 save
pm2 startup
```

5. **Deploy Frontend**
```bash
cd frontend
npm install
npm run build
# Serve with nginx or serve static files
```

#### Azure Deployment

1. **Azure App Service**
- Create Web App for backend
- Create Static Web App for frontend
- Configure environment variables

2. **Azure Database for PostgreSQL**
- Create PostgreSQL server
- Configure firewall rules
- Get connection string

3. **Azure Blob Storage** (for images)
- Create storage account
- Create container
- Configure access

---

## **ENVIRONMENT VARIABLES**

### Backend (.env)
```env
NODE_ENV=production
PORT=5000

# Database
DATABASE_URL=postgresql://user:password@host:5432/dbname
DB_HOST=your-db-host
DB_PORT=5432
DB_NAME=krishi_db
DB_USER=krishi_user
DB_PASSWORD=secure-password

# Redis
REDIS_URL=redis://your-redis-host:6379

# JWT
JWT_SECRET=your-super-secret-jwt-key
JWT_REFRESH_SECRET=your-refresh-secret
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

# OTP Service (Production)
OTP_SERVICE_PROVIDER=msg91
OTP_SERVICE_API_KEY=your-msg91-api-key
OTP_EXPIRES_IN=10

# AWS S3 (Production)
AWS_ACCESS_KEY_ID=your-aws-key
AWS_SECRET_ACCESS_KEY=your-aws-secret
AWS_REGION=ap-south-1
S3_BUCKET_NAME=krishi-marketplace-uploads

# Google Maps
GOOGLE_MAPS_API_KEY=your-google-maps-key

# CORS
CORS_ORIGIN=https://yourdomain.com
```

### Frontend (.env)
```env
REACT_APP_API_URL=https://api.yourdomain.com/api
REACT_APP_GOOGLE_MAPS_API_KEY=your-google-maps-key
REACT_APP_ENVIRONMENT=production
```

---

## **DATABASE MIGRATION**

### Production Database Setup
```bash
# Connect to production database
psql -h your-db-host -U krishi_user -d krishi_db

# Run initialization script
\i backend/database/init.sql

# Or use migration tool
cd backend
npm run migrate
```

---

## **SSL/HTTPS SETUP**

### Using Nginx with Let's Encrypt

1. **Install Nginx and Certbot**
```bash
sudo apt update
sudo apt install nginx certbot python3-certbot-nginx
```

2. **Nginx Configuration**
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

3. **Get SSL Certificate**
```bash
sudo certbot --nginx -d yourdomain.com
```

---

## **MONITORING & LOGGING**

### PM2 Monitoring
```bash
# Monitor processes
pm2 monit

# View logs
pm2 logs krishi-backend

# Restart on crash
pm2 start src/server.js --name krishi-backend --watch
```

### Log Management
- Logs stored in `backend/logs/`
- Error logs: `error.log`
- Combined logs: `combined.log`
- Rotate logs regularly

### Health Checks
- Backend: `https://api.yourdomain.com/health`
- Frontend: `https://yourdomain.com`

---

## **BACKUP STRATEGY**

### Database Backup
```bash
# Daily backup script
pg_dump -h your-db-host -U krishi_user krishi_db > backup_$(date +%Y%m%d).sql

# Restore
psql -h your-db-host -U krishi_user krishi_db < backup_20240101.sql
```

### Automated Backups
- Set up cron job for daily backups
- Store backups in S3/Azure Blob
- Retain backups for 30 days

---

## **SECURITY CHECKLIST**

- [ ] Change all default passwords
- [ ] Use strong JWT secrets
- [ ] Enable HTTPS/SSL
- [ ] Configure CORS properly
- [ ] Set up firewall rules
- [ ] Enable database encryption
- [ ] Use environment variables for secrets
- [ ] Regular security updates
- [ ] Enable rate limiting
- [ ] Set up DDoS protection

---

## **SCALING CONSIDERATIONS**

### Horizontal Scaling
- Use load balancer (AWS ALB, Azure Load Balancer)
- Multiple backend instances
- Database read replicas
- Redis cluster for caching

### Vertical Scaling
- Increase server resources
- Optimize database queries
- Use CDN for static assets
- Enable compression

---

## **TROUBLESHOOTING**

### Common Issues

1. **Database Connection Failed**
   - Check database credentials
   - Verify network connectivity
   - Check firewall rules

2. **OTP Not Sending**
   - Verify SMS service API key
   - Check account balance
   - Review service logs

3. **Image Upload Fails**
   - Check S3 permissions
   - Verify bucket configuration
   - Check file size limits

4. **High Memory Usage**
   - Optimize queries
   - Enable caching
   - Scale horizontally

---

## **POST-DEPLOYMENT**

1. **Verify All Services**
   - Test authentication
   - Test listing creation
   - Test messaging
   - Test admin functions

2. **Monitor Performance**
   - Check response times
   - Monitor error rates
   - Track user activity

3. **Set Up Alerts**
   - Server downtime
   - High error rates
   - Database issues
   - Disk space

---

**Deployment Status**: Ready  
**Last Updated**: 2024


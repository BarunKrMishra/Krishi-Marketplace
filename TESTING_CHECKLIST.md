# Testing Checklist
## Krishi Marketplace Platform - Pre-Deployment Testing

**Date**: 2024  
**Purpose**: Comprehensive testing before deployment

---

## 🔍 **PRE-TESTING SETUP**

### Environment Setup
- [ ] Node.js 18+ installed
- [ ] PostgreSQL 14+ installed and running
- [ ] Redis installed (optional)
- [ ] Docker installed (optional)
- [ ] All dependencies installed (`npm run install:all`)
- [ ] Environment variables configured
- [ ] Database initialized
- [ ] Backend server starts without errors
- [ ] Frontend server starts without errors

---

## ✅ **AUTHENTICATION TESTING**

### OTP Flow
- [ ] Send OTP with valid phone number (10 digits)
- [ ] Send OTP with invalid phone number (rejected)
- [ ] OTP appears in console (development mode)
- [ ] Verify OTP with correct code (success)
- [ ] Verify OTP with incorrect code (rejected)
- [ ] Verify OTP with expired code (rejected)
- [ ] New user registration flow
- [ ] Existing user login flow
- [ ] Role selection (Farmer/Buyer)
- [ ] JWT token received after login
- [ ] Token stored in localStorage

### Token Management
- [ ] Protected routes require token
- [ ] Invalid token rejected
- [ ] Expired token triggers refresh
- [ ] Refresh token works
- [ ] Logout clears tokens

---

## 👨‍🌾 **FARMER FEATURES TESTING**

### Dashboard
- [ ] Farmer dashboard loads
- [ ] Shows "My Listings" section
- [ ] Shows empty state when no listings
- [ ] Create Listing button works
- [ ] Profile button works
- [ ] Notification bell displays
- [ ] Language switcher works

### Listing Management
- [ ] Create listing form loads
- [ ] All required fields validated
- [ ] Image upload works (multiple images)
- [ ] Listing created successfully
- [ ] Listing appears in "My Listings"
- [ ] Edit listing form loads
- [ ] Edit listing saves changes
- [ ] Delete listing works
- [ ] Mark as sold works
- [ ] Listing status updates correctly

### Messages
- [ ] Receive messages from buyers
- [ ] View conversations list
- [ ] Send reply messages
- [ ] Message notifications appear

---

## 🛒 **BUYER FEATURES TESTING**

### Dashboard
- [ ] Buyer dashboard loads
- [ ] Shows listings grid
- [ ] Search input works
- [ ] Filter options work
- [ ] Search results update
- [ ] Empty state shows when no results
- [ ] Profile button works
- [ ] Transactions link works
- [ ] Insights link works
- [ ] Feedback link works

### Listing Interaction
- [ ] View listing details
- [ ] See all listing information
- [ ] View farmer details
- [ ] See location on map (if API key set)
- [ ] Contact farmer button works
- [ ] Buy Now button works (if payment configured)
- [ ] View Ratings button works
- [ ] Save listing works
- [ ] Saved listings appear in saved section

### Search & Filter
- [ ] Search by crop name
- [ ] Filter by state
- [ ] Filter by price range
- [ ] Multiple filters combined
- [ ] Search results paginate
- [ ] Full-text search works

### Messaging
- [ ] Send message to farmer
- [ ] View conversation
- [ ] Receive replies
- [ ] Message notifications
- [ ] Mark messages as read

---

## 💳 **PAYMENT TESTING**

### Payment Flow (If Razorpay Configured)
- [ ] Payment page loads
- [ ] Quantity selection works
- [ ] Total amount calculates correctly
- [ ] Create payment order works
- [ ] Razorpay checkout opens
- [ ] Payment verification works
- [ ] Transaction recorded
- [ ] Listing quantity updates
- [ ] Notification sent to farmer

### Transaction History
- [ ] View transactions page
- [ ] See all transactions
- [ ] Transaction details correct
- [ ] Payment status displayed
- [ ] Filter by status works

---

## ⭐ **RATING & REVIEW TESTING**

### Rating System
- [ ] View user ratings page
- [ ] See average rating
- [ ] See all reviews
- [ ] Submit rating (1-5 stars)
- [ ] Submit review text
- [ ] Rating saved correctly
- [ ] Average rating updates
- [ ] Cannot rate yourself
- [ ] Rating appears in list

---

## 📊 **ANALYTICS & INSIGHTS TESTING**

### Analytics Dashboard (Admin)
- [ ] Analytics dashboard loads
- [ ] Shows total events
- [ ] Shows page views
- [ ] Shows user metrics
- [ ] Shows listing metrics
- [ ] Daily active users chart
- [ ] Data updates correctly

### Market Insights
- [ ] Price trends page loads
- [ ] Shows price trends data
- [ ] Popular crops displayed
- [ ] Price ranges shown
- [ ] Filters work
- [ ] Data accurate

---

## 🔔 **NOTIFICATION TESTING**

### Notification System
- [ ] Notification bell displays
- [ ] Unread count badge shows
- [ ] Click bell opens dropdown
- [ ] Notifications list displays
- [ ] Mark as read works
- [ ] Mark all as read works
- [ ] Notification links work
- [ ] Real-time updates (polling)

### Notification Types
- [ ] Listing approved notification
- [ ] Listing rejected notification
- [ ] New message notification
- [ ] Transaction notification

---

## 👤 **PROFILE MANAGEMENT TESTING**

### Profile Page
- [ ] Profile page loads
- [ ] Shows current user info
- [ ] Edit form works
- [ ] Update profile saves
- [ ] Changes reflect immediately
- [ ] Validation works

---

## 👨‍💼 **ADMIN FEATURES TESTING**

### Admin Dashboard
- [ ] Admin dashboard loads
- [ ] Shows statistics
- [ ] User counts correct
- [ ] Listing counts correct
- [ ] Report counts correct

### Listing Management
- [ ] View pending listings
- [ ] Approve listing works
- [ ] Reject listing works
- [ ] Listing status updates
- [ ] Notification sent to farmer

### Report Management
- [ ] View all reports
- [ ] Filter reports
- [ ] Update report status
- [ ] Resolve report
- [ ] Dismiss report

### Analytics
- [ ] Analytics dashboard accessible
- [ ] All metrics display
- [ ] Data accurate

---

## 🔍 **SEARCH & FILTER TESTING**

### Search Functionality
- [ ] Search by crop name
- [ ] Search in description
- [ ] Search in category
- [ ] Case insensitive search
- [ ] Partial match works
- [ ] No results message

### Filtering
- [ ] Filter by state
- [ ] Filter by district
- [ ] Filter by price range
- [ ] Filter by quantity
- [ ] Multiple filters
- [ ] Clear filters

---

## 💬 **MESSAGING TESTING**

### Chat Interface
- [ ] Chat page loads
- [ ] Messages display
- [ ] Send message works
- [ ] Messages appear immediately
- [ ] Message history loads
- [ ] Mark as read works
- [ ] Conversation list works
- [ ] Unread count updates

---

## 📸 **IMAGE UPLOAD TESTING**

### Image Upload
- [ ] Upload single image
- [ ] Upload multiple images
- [ ] Image validation (type, size)
- [ ] Images display in listing
- [ ] Images accessible via URL
- [ ] Image deletion works

---

## 🌐 **MULTI-LANGUAGE TESTING**

### Language Support
- [ ] Language switcher displays
- [ ] Switch to Hindi works
- [ ] Switch to English works
- [ ] All text translates
- [ ] Language persists (localStorage)
- [ ] Page reload maintains language

---

## 🗺️ **MAPS INTEGRATION TESTING**

### Google Maps (If API Key Set)
- [ ] Map displays on listing detail
- [ ] Location marker shows
- [ ] Map interactive
- [ ] Correct location displayed
- [ ] Works without API key (graceful degradation)

---

## 📱 **RESPONSIVE DESIGN TESTING**

### Mobile View
- [ ] Layout adapts to mobile
- [ ] Navigation works on mobile
- [ ] Forms usable on mobile
- [ ] Images scale correctly
- [ ] Touch targets adequate

### Tablet View
- [ ] Layout adapts to tablet
- [ ] Grid columns adjust
- [ ] Forms readable

### Desktop View
- [ ] Full layout displays
- [ ] All features accessible
- [ ] Optimal spacing

---

## ⚡ **PERFORMANCE TESTING**

### Load Times
- [ ] Initial page load < 3s
- [ ] API responses < 1s
- [ ] Image loading optimized
- [ ] No unnecessary re-renders

### Caching
- [ ] Listing cache works (if Redis)
- [ ] Cache invalidation works
- [ ] Performance improved with cache

---

## 🔒 **SECURITY TESTING**

### Authentication
- [ ] Unauthorized access blocked
- [ ] Role-based access works
- [ ] Token validation works
- [ ] Password/OTP not exposed

### Input Validation
- [ ] SQL injection prevented
- [ ] XSS attacks prevented
- [ ] File upload validated
- [ ] Input sanitized

### API Security
- [ ] Rate limiting works
- [ ] CORS configured correctly
- [ ] Headers secure (Helmet)
- [ ] Sensitive data not logged

---

## 🐛 **ERROR HANDLING TESTING**

### Error Scenarios
- [ ] Network errors handled
- [ ] API errors display user-friendly messages
- [ ] 404 pages work
- [ ] 500 errors handled
- [ ] Validation errors clear
- [ ] Error logs created

---

## 🔄 **INTEGRATION TESTING**

### End-to-End Flows
- [ ] Complete registration flow
- [ ] Complete listing creation flow
- [ ] Complete purchase flow (if payment configured)
- [ ] Complete messaging flow
- [ ] Complete admin approval flow

### Data Consistency
- [ ] User data consistent
- [ ] Listing data consistent
- [ ] Transaction data consistent
- [ ] Ratings data consistent

---

## 📊 **ANALYTICS TESTING**

### Event Tracking
- [ ] Page views tracked
- [ ] Listing views tracked
- [ ] Searches tracked
- [ ] Messages tracked
- [ ] Analytics dashboard shows data

---

## 💬 **FEEDBACK SYSTEM TESTING**

### Feedback Submission
- [ ] Feedback form loads
- [ ] Submit feedback works
- [ ] All feedback types work
- [ ] Rating submission works
- [ ] Feedback saved

### Admin Feedback Management
- [ ] View all feedback
- [ ] Filter feedback
- [ ] Update status
- [ ] Add response

---

## 🎯 **ISSUES TO CHECK**

### Common Issues
- [ ] Console errors (browser & server)
- [ ] Network errors
- [ ] Database connection issues
- [ ] Missing environment variables
- [ ] Port conflicts
- [ ] CORS errors
- [ ] Authentication failures
- [ ] Image upload failures
- [ ] Payment integration issues
- [ ] Map display issues

---

## 📝 **TESTING RESULTS**

### Test Results Template
```
Date: __________
Tester: __________

Backend Tests: ___/___ passed
Frontend Tests: ___/___ passed
Integration Tests: ___/___ passed

Critical Issues Found: ___
Medium Issues Found: ___
Minor Issues Found: ___

Overall Status: [ ] Ready [ ] Needs Fixes
```

---

## 🚀 **POST-TESTING ACTIONS**

### If Issues Found
1. Document all issues
2. Prioritize (Critical/Medium/Minor)
3. Fix critical issues first
4. Re-test after fixes
5. Update documentation

### If All Tests Pass
1. Prepare for deployment
2. Review deployment guide
3. Set up production environment
4. Configure production services
5. Deploy to staging first
6. Final production deployment

---

**Complete this checklist before deployment!**


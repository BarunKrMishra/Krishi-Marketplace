# Wireframes & User Flow Diagrams
## Krishi Marketplace Platform

**Version:** 1.0  
**Date:** 2024

---

## **USER FLOW DIAGRAMS**

### 1. Farmer User Flow

```
[Start] → [Login/Register] → [OTP Verification] → [Role Selection: Farmer]
    ↓
[Farmer Dashboard]
    ├── [Create Listing] → [Fill Form] → [Submit] → [Pending Approval] → [Active Listing]
    ├── [View My Listings] → [Edit/Delete/Mark Sold]
    ├── [Messages] → [View Conversations] → [Chat with Buyer]
    └── [Profile] → [Edit Profile]
```

### 2. Buyer User Flow

```
[Start] → [Login/Register] → [OTP Verification] → [Role Selection: Buyer]
    ↓
[Buyer Dashboard]
    ├── [Browse Listings] → [Search/Filter] → [View Details] → [Contact Farmer] → [Chat]
    ├── [Saved Listings] → [View Saved] → [Contact/Remove]
    ├── [Messages] → [View Conversations] → [Chat with Farmer]
    └── [Profile] → [Edit Profile]
```

### 3. Admin User Flow

```
[Start] → [Login] → [Admin Dashboard]
    ├── [Pending Listings] → [Review] → [Approve/Reject]
    ├── [Reports] → [Review] → [Resolve/Dismiss]
    ├── [Users] → [View/Manage Users]
    └── [Analytics] → [View Stats]
```

---

## **SCREEN WIREFRAMES**

### Authentication Flow

#### Screen 1: Login/OTP Entry
```
┌─────────────────────────────┐
│   Krishi Marketplace        │
│   Connect farmers & buyers   │
├─────────────────────────────┤
│                             │
│   [Phone Number Input]      │
│   ┌─────────────────────┐   │
│   │  Enter 10 digits    │   │
│   └─────────────────────┘   │
│                             │
│   [Send OTP Button]         │
│                             │
│   ┌─────────────────────┐   │
│   │     Send OTP        │   │
│   └─────────────────────┘   │
│                             │
└─────────────────────────────┘
```

#### Screen 2: OTP Verification
```
┌─────────────────────────────┐
│   Krishi Marketplace        │
├─────────────────────────────┤
│                             │
│   OTP sent to:              │
│   +91 9876543210            │
│                             │
│   [OTP Input]               │
│   ┌─────────────────────┐   │
│   │  Enter 6-digit OTP  │   │
│   └─────────────────────┘   │
│                             │
│   [Verify OTP Button]       │
│   [Resend OTP]              │
│                             │
└─────────────────────────────┘
```

#### Screen 3: Role Selection (New Users)
```
┌─────────────────────────────┐
│   Complete Your Profile     │
├─────────────────────────────┤
│                             │
│   I am a:                   │
│   ○ Farmer                  │
│   ● Buyer                   │
│                             │
│   [Name Input]              │
│   [State Input]             │
│   [District Input]          │
│                             │
│   [Complete Registration]  │
│                             │
└─────────────────────────────┘
```

---

### Farmer Dashboard

#### Screen 4: Farmer Dashboard
```
┌─────────────────────────────┐
│ ☰  Farmer Dashboard    👤  │
├─────────────────────────────┤
│                             │
│   My Listings          [+]  │
│                             │
│   ┌─────────┐  ┌─────────┐ │
│   │ [Image] │  │ [Image] │ │
│   │ Wheat   │  │ Rice    │ │
│   │ 100 kg  │  │ 50 kg   │ │
│   │ ₹25/kg  │  │ ₹30/kg  │ │
│   │ Active  │  │ Pending │ │
│   └─────────┘  └─────────┘ │
│                             │
│   [Messages] [Profile]     │
│                             │
└─────────────────────────────┘
```

#### Screen 5: Create Listing
```
┌─────────────────────────────┐
│ ← Create New Listing        │
├─────────────────────────────┤
│                             │
│   Crop Name:                │
│   [___________________]      │
│                             │
│   Category:                 │
│   [Dropdown ▼]             │
│                             │
│   Quantity: [___] Unit: [▼]│
│                             │
│   Price per Unit:           │
│   [₹________]               │
│                             │
│   Description:              │
│   [___________________]     │
│   [___________________]     │
│                             │
│   Location:                │
│   District: [_______]       │
│   State: [_______]          │
│                             │
│   [Upload Images]          │
│                             │
│   [Cancel] [Create Listing] │
│                             │
└─────────────────────────────┘
```

---

### Buyer Dashboard

#### Screen 6: Buyer Dashboard
```
┌─────────────────────────────┐
│ ☰  Buyer Dashboard    💬👤 │
├─────────────────────────────┤
│                             │
│   Browse Listings           │
│                             │
│   [Search...] [🔍]          │
│                             │
│   Filters:                  │
│   Crop: [____]              │
│   State: [____]             │
│   Price: [Min] - [Max]       │
│   [Apply Filters]           │
│                             │
│   ┌─────────┐  ┌─────────┐ │
│   │ [Image] │  │ [Image] │ │
│   │ Wheat   │  │ Rice    │ │
│   │ 100 kg  │  │ 50 kg   │ │
│   │ ₹25/kg  │  │ ₹30/kg  │ │
│   │ Farmer: │  │ Farmer: │ │
│   │ [Contact]│ │ [Contact]│ │
│   └─────────┘  └─────────┘ │
│                             │
└─────────────────────────────┘
```

#### Screen 7: Listing Detail
```
┌─────────────────────────────┐
│ ← Listing Details          │
├─────────────────────────────┤
│                             │
│   [Large Image]             │
│                             │
│   Wheat                      │
│   ₹25 per kg                │
│                             │
│   Quantity: 100 kg          │
│   Location: District, State  │
│   Delivery: Buyer Pickup    │
│                             │
│   Description:              │
│   Fresh wheat from...       │
│                             │
│   Farmer Details:           │
│   👤 Farmer Name            │
│   📞 +91 9876543210         │
│   📍 Location               │
│                             │
│   [Contact Farmer] [Save]   │
│                             │
└─────────────────────────────┘
```

---

### Chat Interface

#### Screen 8: Chat
```
┌─────────────────────────────┐
│ ← Chat with Farmer Name    │
├─────────────────────────────┤
│                             │
│   ┌─────────────────────┐   │
│   │ Farmer:             │   │
│   │ Hello, interested?  │   │
│   │ 10:30 AM           │   │
│   └─────────────────────┘   │
│                             │
│   ┌─────────────────────┐   │
│   │ You:                │   │
│   │ Yes, what's the     │   │
│   │ best price?         │   │
│   │ 10:32 AM           │   │
│   └─────────────────────┘   │
│                             │
│   ┌─────────────────────┐   │
│   │ Farmer:             │   │
│   │ ₹24 per kg          │   │
│   │ 10:33 AM           │   │
│   └─────────────────────┘   │
│                             │
│   [Type message...] [Send]  │
│                             │
└─────────────────────────────┘
```

---

### Admin Dashboard

#### Screen 9: Admin Dashboard
```
┌─────────────────────────────┐
│ ☰  Admin Dashboard     👤  │
├─────────────────────────────┤
│                             │
│   Stats:                     │
│   ┌────┐ ┌────┐ ┌────┐    │
│   │100 │ │500 │ │ 20 │     │
│   │Users│ │List│ │Rep │     │
│   └────┘ └────┘ └────┘    │
│                             │
│   Pending Listings          │
│   ┌─────────────────────┐   │
│   │ Wheat - 100 kg      │   │
│   │ Farmer: John        │   │
│   │ [Approve] [Reject]  │   │
│   └─────────────────────┘   │
│                             │
│   Pending Reports           │
│   ┌─────────────────────┐   │
│   │ Report #123         │   │
│   │ Reason: Spam        │   │
│   │ [Resolve] [Dismiss] │   │
│   └─────────────────────┘   │
│                             │
└─────────────────────────────┘
```

---

## **INFORMATION ARCHITECTURE**

```
Krishi Marketplace
│
├── Authentication
│   ├── Login (OTP)
│   ├── Role Selection
│   └── Profile Setup
│
├── Farmer Section
│   ├── Dashboard
│   ├── Create Listing
│   ├── My Listings
│   │   ├── View Listing
│   │   ├── Edit Listing
│   │   └── Delete Listing
│   ├── Messages
│   └── Profile
│
├── Buyer Section
│   ├── Dashboard (Browse)
│   ├── Search & Filter
│   ├── Listing Detail
│   ├── Saved Listings
│   ├── Messages
│   └── Profile
│
└── Admin Section
    ├── Dashboard
    ├── Pending Listings
    ├── Reports
    ├── Users
    └── Analytics
```

---

## **USER JOURNEY MAPS**

### Farmer Journey: Selling Produce

1. **Awareness**: Learns about platform
2. **Registration**: Downloads app, registers with phone
3. **Onboarding**: Completes profile, selects farmer role
4. **First Listing**: Creates first crop listing
5. **Waiting**: Waits for admin approval
6. **Active**: Listing goes live, receives inquiries
7. **Engagement**: Responds to buyer messages
8. **Transaction**: Negotiates and completes sale
9. **Update**: Marks listing as sold
10. **Repeat**: Creates new listings

### Buyer Journey: Purchasing Produce

1. **Discovery**: Finds platform or listing
2. **Registration**: Registers as buyer
3. **Browse**: Searches for produce
4. **Filter**: Applies filters (location, price, crop)
5. **View Details**: Opens listing detail page
6. **Contact**: Initiates chat with farmer
7. **Negotiate**: Discusses price and quantity
8. **Decision**: Agrees on terms
9. **Transaction**: Completes purchase
10. **Repeat**: Searches for more produce

---

**Document Status**: Complete  
**Next Steps**: Create high-fidelity mockups and design system


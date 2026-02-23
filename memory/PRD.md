# Samvedanam Investment Banking Website - PRD

**Created:** December 24, 2024  
**Status:** Phase 1 Complete - Frontend with Mock Data

---

## Original Problem Statement
Build an investment banking website based on samvedanam.com. Understand and learn everything present in samvedanam.com and build a high-profile website.

---

## User Personas

### Primary Users
1. **Startup Founders** - Seeking seed funding (<$2Mn)
2. **Corporate/MSME Leaders** - Looking for growth capital and M&A advisory (>$2Mn)
3. **Business Owners** - Need strategic advisory and market research

### Secondary Users
1. **Investors** - Seeking deal advisory services
2. **Job Seekers** - Exploring career opportunities

---

## Core Requirements

### Design Preferences (Confirmed by User)
- **Purpose:** Lead generation and showcasing services
- **Services:** All services from samvedanam.com (Investment Banking, M&A, Business Advisory)
- **Design:** Bold & sophisticated with premium luxury feel
- **Features:** Contact forms, newsletter, case studies, team profiles
- **Colors:** Professional palette - Deep navy (slate-950/900), amber/gold accents

### Technical Stack
- Frontend: React 19 + Tailwind CSS + Shadcn/UI
- Backend: FastAPI + Python
- Database: MongoDB
- Styling: Inter font family, glass-morphism effects, smooth animations

---

## What's Been Implemented

### Phase 1: Frontend with Mock Data (Dec 24, 2024) ✅

#### Pages Created
1. **HomePage.jsx** - Complete single-page website with all sections

#### Sections Implemented
1. **Header/Navigation**
   - Fixed header with logo
   - Navigation links (Services, Approach, Team, Testimonials)
   - CTA button

2. **Hero Section**
   - Compelling headline with background image
   - Two CTAs: "Schedule a Consultation" and "Our Services"
   - Stats cards: 50+ clients, 20+ transactions, $2Bn+ deals, 20+ years experience

3. **Services Section**
   - Three service cards with images
   - "0 to 1" - Seed funding
   - "1 to 10" - Fund raising & M&A
   - "0 to 10" - Business Advisory
   - Each with features, types, and descriptions

4. **4S Framework Section**
   - SPOT, STRUCTURE, SHOOT, SYNERGIZE
   - Colored gradient icons
   - Step-by-step explanation

5. **Why Choose Us Section**
   - Three differentiators with images
   - Tier 1 experts, customized value, success-based engagement

6. **Team Section**
   - 6 team members with profiles
   - Abhishek Chauhan (CEO), Sunny Garg, Rohit Singh, Ajay Krishnan, Sulabh Varshney, Nitin Garg
   - LinkedIn links, bios, contact info

7. **Testimonials Section**
   - 6 client testimonials
   - 5-star ratings
   - Client names and companies

8. **Blog Section**
   - 2 featured blog posts
   - Images, excerpts, author info

9. **FAQ Section**
   - 6 frequently asked questions
   - Shadcn accordion component
   - Smooth animations

10. **Contact Section**
    - Contact form with validation
    - Service selection dropdown
    - Contact information cards
    - Newsletter subscription box

11. **Footer**
    - Company info, service links, social media
    - Copyright notice

#### Mock Data
- All data stored in `/app/frontend/src/utils/mockData.js`
- Form submissions use mock handlers with toast notifications
- Data includes: services, team, testimonials, blogs, FAQs, stats

#### Design Elements
- Deep navy/slate background (slate-950, slate-900)
- Amber/gold accents (#d97706, #f59e0b)
- Glass-morphism cards with backdrop blur
- Hover effects and transitions
- Custom scrollbar
- Inter font family
- Responsive grid layouts

---

## API Contracts (For Backend Implementation)

### Endpoints to Create

#### 1. Contact Form
```
POST /api/contact
Body: {
  name: string,
  email: string,
  phone: string,
  service: string,
  message: string
}
Response: { success: boolean, message: string }
```

#### 2. Newsletter Subscription
```
POST /api/newsletter
Body: {
  email: string
}
Response: { success: boolean, message: string }
```

#### 3. Team Members
```
GET /api/team
Response: Team[]
```

#### 4. Testimonials
```
GET /api/testimonials
Response: Testimonial[]
```

#### 5. Blog Posts
```
GET /api/blog
Response: BlogPost[]

GET /api/blog/:slug
Response: BlogPost
```

#### 6. Services
```
GET /api/services
Response: Service[]
```

---

## Database Schema

### Collections

#### contacts
```javascript
{
  _id: ObjectId,
  name: string,
  email: string,
  phone: string,
  service: string,
  message: string,
  createdAt: datetime,
  status: string // 'new', 'contacted', 'closed'
}
```

#### newsletter_subscribers
```javascript
{
  _id: ObjectId,
  email: string,
  subscribedAt: datetime,
  isActive: boolean
}
```

#### team_members
```javascript
{
  _id: ObjectId,
  name: string,
  role: string,
  position: string,
  bio: string,
  education: string,
  email: string,
  linkedin: string,
  image: string,
  order: number
}
```

#### testimonials
```javascript
{
  _id: ObjectId,
  name: string,
  company: string,
  role: string,
  content: string,
  rating: number,
  isVisible: boolean
}
```

#### blog_posts
```javascript
{
  _id: ObjectId,
  title: string,
  slug: string,
  excerpt: string,
  content: string,
  author: string,
  date: datetime,
  category: string,
  image: string,
  published: boolean
}
```

---

## Prioritized Backlog

### P0 - Critical (Next Phase)
1. **Backend API Development**
   - Contact form endpoint with email notifications
   - Newsletter subscription endpoint
   - Admin authentication
   
2. **Database Integration**
   - Create MongoDB models
   - Connect frontend to backend APIs
   - Remove mock data

3. **Email Integration**
   - Contact form email notifications
   - Newsletter confirmation emails

### P1 - High Priority
1. **Admin Panel**
   - View contact form submissions
   - Manage newsletter subscribers
   - CRUD for blog posts
   - CRUD for testimonials
   - CRUD for team members

2. **Blog System**
   - Individual blog post pages
   - Rich text editor for content
   - SEO optimization

3. **Form Validation**
   - Backend validation
   - Spam protection
   - Rate limiting

### P2 - Medium Priority
1. **Analytics Integration**
   - Google Analytics
   - Contact form conversion tracking
   
2. **SEO Optimization**
   - Meta tags
   - Structured data
   - Sitemap

3. **Performance**
   - Image optimization
   - Lazy loading
   - Caching

4. **Additional Features**
   - Case studies section
   - Downloadable resources (pitch deck templates)
   - Client portal for deal tracking

---

## Next Tasks

### Immediate (After User Approval)
1. ✅ Get user approval on frontend design
2. Build backend API endpoints
3. Create MongoDB models
4. Integrate frontend with backend
5. Add email notification service
6. Test all forms and interactions
7. Deploy and verify

### Future Enhancements
- Admin dashboard
- Blog CMS
- Client testimonial submission system
- Case study showcases
- Career opportunities section
- Multi-language support

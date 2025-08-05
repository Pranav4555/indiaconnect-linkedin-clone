IndiaConnect - Professional Networking Platform
IndiaConnect is a modern professional networking platform built specifically for India's tech community. It provides a LinkedIn-like experience with features tailored for Indian professionals, startups, and the growing IT ecosystem.

Live Demo: https://indiaconnect-linkedin-clone.vercel.app/

Technology Stack
Frontend
Next.js 15.4.5 - React framework with App Router

React 18 - Modern React with hooks

Tailwind CSS - Utility-first CSS framework

NextAuth.js - Authentication library

Backend
Next.js API Routes - Server-side API endpoints

MongoDB Atlas - Cloud database

Mongoose - MongoDB object modeling

bcryptjs - Password hashing

Deployment & Tools
Vercel - Deployment platform

Git/GitHub - Version control

Node.js - Runtime environment

Features
Core Functionality
User Authentication - Secure registration and login system

User Profiles - Comprehensive profile management with bio editing

Post Creation - Create and share text posts (up to 500 characters)

Social Feed - View posts from all users in chronological order

Dashboard - Personal dashboard with post creation and feed

Session Management - Persistent login across browser sessions

Indian Professional Context
Local Companies - Features Indian IT giants (TCS, Infosys, Wipro, Flipkart, Zomato)

Tech Cities - Highlights major Indian tech hubs (Bangalore, Mumbai, Delhi, Chennai)

Cultural Elements - Indian flag color scheme and local professional scenarios

Educational Context - References to IITs and Indian universities

Enhanced Features
Responsive Design - Mobile-friendly interface

Real-time Validation - Form validation with user feedback

Loading States - Professional loading animations

Error Handling - Comprehensive error management

Professional UI/UX - LinkedIn-quality design and user experience

Setup Instructions
Prerequisites
Node.js 18+ installed

MongoDB Atlas account

Git installed

1. Clone Repository
git clone https://github.com/Pranav4555/indiaconnect-linkedin-clone.git
cd indiaconnect-linkedin-clone
2. Install Dependencies
npm install
3. Environment Variables
Create a .env.local file in the root directory:

# MongoDB Atlas Connection
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.b4gv8xp.mongodb.net/linkedin-clone?retryWrites=true&w=majority&appName=Cluster0

# NextAuth Configuration
NEXTAUTH_SECRET=your-nextauth-secret-key-minimum-32-characters
NEXTAUTH_URL=http://localhost:3000
Replace:

YOUR_USERNAME and YOUR_PASSWORD with your MongoDB Atlas credentials

your-nextauth-secret-key-minimum-32-characters with a secure random string

4. MongoDB Atlas Setup
Create a MongoDB Atlas account at https://www.mongodb.com/atlas

Create a new cluster

Add your IP address to the Network Access whitelist

Create a database user

Get your connection string and update the MONGODB_URI in .env.local

5. Run Development Server

npm run dev
Visit http://localhost:3000 to see your application.

6. Build for Production

npm run build
npm start
Demo User Accounts
Test Account 1
Email: rahul.sharma@indiaconnect.com

Password: india123456

Profile: Software Engineer at Infosys, Bangalore

Test Account 2
Email: priya.kapoor@indiaconnect.com

Password: india123456

Profile: Product Manager at Zomato, Delhi

Creating Your Own Account
Visit the signup page

Fill in your details (name, email, password, bio)

Complete registration

Sign in with your credentials

Project Structure
linkedin-clone/
├── app/                          # Next.js App Router
│   ├── api/                      # API routes
│   │   ├── auth/                 # Authentication endpoints
│   │   └── posts/                # Posts CRUD operations
│   ├── auth/                     # Authentication pages
│   │   ├── signin/               # Sign in page
│   │   └── signup/               # Sign up page
│   ├── dashboard/                # Main dashboard
│   ├── profile/                  # User profile page
│   ├── globals.css               # Global styles
│   ├── layout.js                 # Root layout
│   └── page.js                   # Homepage
├── lib/                          # Utility libraries
│   ├── models/                   # Database schemas
│   │   ├── User.js               # User model
│   │   └── Post.js               # Post model
│   └── mongodb.js                # Database connection
├── .env.local                    # Environment variables
├── next.config.js                # Next.js configuration
├── package.json                  # Dependencies
└── tailwind.config.js            # Tailwind configuration
API Endpoints
Authentication
POST /api/auth/register - User registration

POST /api/auth/signin - User login

GET /api/auth/session - Get current session

Posts
GET /api/posts - Fetch all posts

POST /api/posts - Create new post

Deployment
Deploy to Vercel
Push your code to GitHub

Install Vercel CLI: npm install -g vercel

Login to Vercel: vercel login

Deploy: vercel

Add environment variables in Vercel dashboard

Redeploy: vercel --prod

Environment Variables for Production
Add these in your Vercel dashboard:

MONGODB_URI - Your MongoDB Atlas connection string

NEXTAUTH_SECRET - Your NextAuth secret key

NEXTAUTH_URL - Your production URL (e.g., https://your-app.vercel.app)

Contributing
Fork the repository

Create a feature branch: git checkout -b feature-name

Commit your changes: git commit -m 'Add some feature'

Push to the branch: git push origin feature-name

Open a pull request

Additional Features
Security
Password hashing with bcryptjs

JWT-based session management

Protected API routes

Input validation and sanitization

CSRF protection through NextAuth

User Experience
Professional loading states

Real-time form validation

Error handling with user-friendly messages

Responsive design for all devices

Smooth animations and transitions

Indian Market Focus
Local company references and scenarios

Indian tech city highlights

Cultural color scheme (saffron, white, green)

License
This project is open source and available under the MIT License.

Contact
For questions or support, please contact:

Developer: Pranav Baitule

GitHub: https://github.com/Pranav4555

Project Repository: https://github.com/Pranav4555/indiaconnect-linkedin-clone

Acknowledgments
Built with inspiration from LinkedIn's professional networking model

Designed specifically for India's growing tech ecosystem

Created as part of a full-stack development showcase

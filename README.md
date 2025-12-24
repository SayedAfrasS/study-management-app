# Study Management Web Application

A modern, full-stack study management platform designed for students. Features a minimal black-and-white UI, JWT authentication, AI-powered study assistant, and comprehensive academic management tools.

## 🎯 Overview

This application helps students manage their academic life with:

- **Notes & Question Papers**: Upload, organize, and access study materials
- **GPA Calculator**: Target-based CGPA calculation with subject credit weightage
- **Attendance Tracker**: Smart attendance monitoring with safe bunk calculations
- **Todo List**: Drag-and-drop task management
- **AI Study Assistant**: AI-powered guidance for study planning and academic decisions
- **Subject Management**: Centralized subject configuration

## 🎨 Design Philosophy

**Minimal • Distraction-Free • Academic Focused**

- Black and white color palette only
- Clean typography with clear hierarchy
- Smooth micro-animations
- Desktop-first, mobile-friendly responsive design
- No bright colors or distractions

## 🧱 Tech Stack

### Frontend
- **React 18** with Vite for fast development
- **Tailwind CSS** for styling
- **React Router v6** for navigation
- **Axios** for API requests
- **@dnd-kit** for drag-and-drop functionality
- **react-pdf** & **docx-preview** for file previews

### Backend
- **Node.js** & **Express.js** for server
- **MongoDB** with Mongoose for database
- **JWT** for authentication
- **Multer** for file uploads
- **bcrypt.js** for password hashing
- **OpenRouter API** for AI study assistant

## 📁 Project Structure

```
study-management/
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services
│   │   ├── context/       # React context
│   │   └── hooks/         # Custom hooks
│   ├── package.json
│   └── .env.example
│
├── backend/               # Express backend
│   ├── models/           # MongoDB schemas
│   ├── routes/           # API routes
│   ├── controllers/      # Route handlers
│   ├── middleware/       # Custom middleware
│   ├── utils/            # Helper functions
│   ├── uploads/          # File storage (gitignored)
│   ├── server.js
│   └── .env.example
│
├── .gitignore
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** v16 or higher
- **MongoDB** (local installation or MongoDB Atlas account)
- **OpenRouter API Key** (for AI features) - Get it from [OpenRouter](https://openrouter.ai/)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd "Study website"
```

2. **Backend Setup**
```bash
cd backend
npm install

# Copy environment template
cp .env.example .env

# Edit .env and add your credentials:
# - MongoDB URI
# - JWT Secret (generate a secure random string)
# - OpenRouter API Key (for AI features)
```

3. **Frontend Setup** (in a new terminal)
```bash
cd frontend
npm install
npm run dev
```

4. **Start Backend Server**
```bash
cd backend
npm run dev
```

5. **Access the Application**
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000

## ⚙️ Configuration

### Backend Environment Variables

Create `backend/.env` from `backend/.env.example`:

```env
# Server Configuration
PORT=5000

# Database - Choose one:
# Local MongoDB
MONGODB_URI=mongodb://localhost:27017/study-management
# OR MongoDB Atlas
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/study-management

# JWT Authentication
# Generate using: node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
JWT_SECRET=your_secure_jwt_secret_min_32_characters
JWT_EXPIRE=7d

# CORS Configuration
FRONTEND_URL=http://localhost:5173

# File Upload
MAX_FILE_SIZE=10485760
UPLOAD_PATH=./uploads

# OpenRouter AI Configuration (Required for AI Study Assistant)
OPENROUTER_API_KEY=your_openrouter_api_key
SITE_URL=http://localhost:5173
SITE_NAME=Study Management System
```

### Environment Setup Guide

#### 1. MongoDB Setup

**Option A: Local MongoDB**
```bash
# Install MongoDB locally and use:
MONGODB_URI=mongodb://localhost:27017/study-management
```

**Option B: MongoDB Atlas (Cloud)**
1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a **free tier** cluster
3. Create a database user with password
4. Whitelist IP: `0.0.0.0/0` (for development)
5. Get connection string and add to `.env`

#### 2. JWT Secret Generation

Generate a secure random secret:
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

#### 3. OpenRouter API Setup

1. Visit [OpenRouter](https://openrouter.ai/)
2. Sign up for a free account
3. Generate an API key
4. Add to `.env` as `OPENROUTER_API_KEY`

The app uses the **free DeepSeek model** (`tngtech/deepseek-r1t2-chimera:free`) for AI features.

## 📚 Features

### 🔐 Authentication
- Email/Password registration and login
- JWT-based secure authentication
- Protected routes and API endpoints

### 📚 Subject Management
- Add subjects with name, code, semester, credits
- Track attendance per subject
- Set minimum attendance requirements
- Edit and delete subjects

### 📄 Notes & Question Papers
- Upload **PDF** and **DOCX** files (max 10MB)
- Organize by subject and semester
- Preview files directly in browser
- Download files locally
- Filter by type, subject, semester

### 📊 GPA Calculator

**Target-Based Approach:**
- Set your previous CGPA and completed credits
- Define your target CGPA
- Add current semester subjects with credits
- System calculates the required GPA automatically

**Formula:**
```
Required GPA = (Target CGPA × Total Credits - Previous CGPA × Completed Credits) / Current Semester Credits
```

**Features:**
- Credit weightage visualization
- Subject priority based on credits
- Achievability indicator
- Tips and recommendations

### 📅 Attendance Tracker

**Smart Calculations:**
- Attendance percentage: `(Attended / Total) × 100`
- Safe bunks: `Attended - (Minimum% × Total)`
- Classes needed to reach target: `(Minimum% × Total - Attended) / (1 - Minimum%)`

**Features:**
- Mark present/absent per class
- Real-time percentage updates
- Color-coded status indicators (safe/warning/critical)
- Visual progress bars

### ✅ Todo List

**Minimal Design:**
- Simple task tracking without due dates
- **Drag-and-drop** to reorder tasks (implicit priority)
- Add, complete, and delete tasks
- Separated pending/completed sections

**Technical:**
- Built with **@dnd-kit** for smooth drag-and-drop
- Optimistic UI updates
- Touch and keyboard support

### 🤖 AI Study Assistant

**Powered by OpenRouter API:**
- Uses DeepSeek R1 T2 Chimera model (free tier)
- Context-aware responses based on your academic data
- Guidance on study planning, attendance, GPA improvement

**Features:**
- Analyzes your subjects, attendance, and GPA
- Provides personalized study recommendations
- Helps with productivity and consistency tips
- Professional, academic-focused responses

## 🔌 API Endpoints

### Authentication
```
POST   /api/auth/register          # Create new account
POST   /api/auth/login             # Login with credentials
GET    /api/auth/profile           # Get user profile
PUT    /api/auth/profile           # Update profile
```

### Subjects
```
GET    /api/subjects               # Get all subjects
POST   /api/subjects               # Create subject
PUT    /api/subjects/:id           # Update subject
DELETE /api/subjects/:id           # Delete subject
PUT    /api/subjects/:id/attendance # Update attendance
```

### Notes
```
GET    /api/notes                  # Get all notes
POST   /api/notes                  # Upload note (multipart)
GET    /api/notes/:id              # Get note details
GET    /api/notes/:id/download     # Download file
DELETE /api/notes/:id              # Delete note
```

### Todos
```
GET    /api/todos                  # Get all todos
POST   /api/todos                  # Create todo
PUT    /api/todos/:id              # Update todo
DELETE /api/todos/:id              # Delete todo
PUT    /api/todos/reorder          # Reorder todos (drag-drop)
```

### AI Study Assistant
```
POST   /api/ai/study-assistant     # Get AI guidance
```

## 🎨 UI Components

All components follow the minimal black-and-white design:

- **Button**: Primary, secondary, danger variants
- **Input**: Clean with focus states
- **Card**: Subtle shadows with hover effects
- **Modal**: Smooth slide-up animation
- **Select**: Consistent custom styling

## 🔒 Security Features

- **JWT tokens** with configurable expiration
- **Password hashing** with bcrypt (10 salt rounds)
- **Helmet.js** for security headers
- **Rate limiting** (100 requests per 15 minutes)
- **CORS** configuration
- **Input validation** on all endpoints
- **File type and size restrictions**

## 📱 Responsive Design

- Desktop-first approach
- Adaptive layouts for tablets and mobile
- Touch-friendly interactions
- Consistent experience across all devices

## 🛠 Development

### Run Backend (Development Mode)
```bash
cd backend
npm run dev    # Uses nodemon for auto-restart
```

### Run Frontend (Development Mode)
```bash
cd frontend
npm run dev    # Vite dev server with HMR
```

### Production Build

**Frontend:**
```bash
cd frontend
npm run build          # Creates optimized build in dist/
npm run preview        # Preview production build locally
```

**Backend:**
```bash
cd backend
npm start              # Production mode
```

## 🧪 Testing the Application

1. **Register** a new account
2. **Update Profile** with previous CGPA and completed credits
3. **Add Subjects** with credits and minimum attendance
4. **Upload Notes** and question papers for subjects
5. **Check GPA Calculator** to see required GPA
6. **Track Attendance** by marking classes
7. **Create Todos** and reorder them via drag-and-drop
8. **Use AI Study Assistant** for personalized guidance

## 📦 Deployment

### Backend Deployment (Heroku, Railway, Render)

1. Set environment variables in platform dashboard
2. Set `NODE_ENV=production`
3. Use production MongoDB URI
4. Deploy from GitHub repository

### Frontend Deployment (Vercel, Netlify)

1. Build command: `npm run build`
2. Publish directory: `dist`
3. Set environment variable for API URL (if needed)
4. Deploy from GitHub repository

### Recommended Services

- **Database**: MongoDB Atlas (free tier)
- **Backend**: Railway, Render, or Heroku
- **Frontend**: Vercel or Netlify
- **File Storage**: Consider Cloudinary for production

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Verify connection string format
- Check IP whitelist in MongoDB Atlas
- Ensure database user has proper permissions

### AI Features Not Working
- Verify `OPENROUTER_API_KEY` is set correctly
- Check API key validity at OpenRouter dashboard
- Ensure `.env` file is properly loaded

### File Upload Issues
- Check `uploads/` directory exists and has write permissions
- Verify `MAX_FILE_SIZE` setting
- Ensure correct file types (PDF, DOCX)

## 📈 Future Enhancements

- [ ] Calendar view for deadlines
- [ ] Email notifications
- [ ] Study session timer (Pomodoro)
- [ ] Grade tracking per subject
- [ ] Export data as PDF/Excel
- [ ] Dark mode toggle
- [ ] Mobile app (React Native)
- [ ] Collaborative study groups

## 👥 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the **MIT License** - feel free to use it for personal or commercial projects.

## 🙏 Acknowledgments

- Built with modern web technologies
- Inspired by minimal design principles
- Focused on student productivity and academic success
- AI powered by OpenRouter and DeepSeek

---

**Made for students who value simplicity and productivity** 🎓

For questions or support, please open an issue on GitHub.

**Made for students who value simplicity and productivity** 🎓

For questions or support, please open an issue on GitHub.

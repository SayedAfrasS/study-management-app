# Study Management Web Application

A production-ready, full-stack study management platform designed for students. Features a minimal black-and-white UI, JWT authentication with Google OAuth, and comprehensive academic management tools.

## 🎯 Overview

This application helps students manage their academic life with:

- **Notes & Question Papers**: Upload, organize, and access study materials
- **GPA Calculator**: Target-based CGPA calculation with subject credit weightage
- **Attendance Tracker**: Smart attendance monitoring with safe bunk calculations
- **Todo List**: Drag-and-drop task management
- **Assignment Tracker**: Auto-calculated deadlines based on lab schedules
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
- React 18 (Vite)
- Tailwind CSS
- React Router v6
- Axios
- @dnd-kit (drag-and-drop)
- react-pdf & docx-preview

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication
- Passport.js (Google OAuth)
- Multer (file uploads)
- bcrypt.js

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
│   └── package.json
│
├── backend/               # Express backend
│   ├── models/           # MongoDB schemas
│   ├── routes/           # API routes
│   ├── controllers/      # Route handlers
│   ├── middleware/       # Custom middleware
│   ├── utils/            # Helper functions
│   └── server.js
│
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- Node.js v16+
- MongoDB Atlas account (free tier)
- Google OAuth credentials (optional)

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
cp .env.example .env
# Edit .env with your MongoDB URI and other credentials
npm run dev
```

3. **Frontend Setup** (in a new terminal)
```bash
cd frontend
npm install
npm run dev
```

4. **Access the Application**
- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## ⚙️ Configuration

### Backend Environment Variables

Create `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/study-management
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=7d

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback

FRONTEND_URL=http://localhost:5173

MAX_FILE_SIZE=10485760
UPLOAD_PATH=./uploads
```

### MongoDB Setup

1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster (free tier)
3. Create database user
4. Whitelist IP: `0.0.0.0/0` (development)
5. Copy connection string to `.env`

### Google OAuth Setup (Optional)

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create project
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect: `http://localhost:5000/api/auth/google/callback`
6. Add credentials to `.env`

## 📚 Features Documentation

### 🔐 Authentication

- **Email/Password**: Standard registration and login
- **Google OAuth**: One-click sign-in with Google
- **Account Merging**: Email and Google accounts merge automatically
- **JWT Tokens**: Secure, stateless authentication

### 📚 Subjects

- Add subjects with name, code, semester, credits
- Configure lab days for assignment calculation
- Set minimum attendance percentage per subject
- Edit and delete subjects

### 📄 Notes & Question Papers

- Upload PDF and DOCX files (max 10MB)
- Organize by subject and semester
- Preview files in browser
- Download files locally
- Filter by type, subject, semester

### 📊 GPA Calculator

**Target-Based Approach:**
- Set your previous CGPA and completed credits
- Define target CGPA
- Add current semester subjects with credits
- System calculates required GPA

**Features:**
- Credit weightage visualization
- Subject priority based on credits
- Achievability indicator
- Tips and recommendations

**Formula:**
```
Required GPA = (Target CGPA × Total Credits - Previous CGPA × Completed Credits) / Current Credits
```

### 📅 Attendance Tracker

**Smart Calculations:**
- Attendance percentage: `(Attended / Total) × 100`
- Safe bunk count: `Attended - (Minimum% × Total)`
- Classes needed: `(Minimum% × Total - Attended) / (1 - Minimum%)`

**Features:**
- Mark present/absent per class
- Real-time percentage updates
- Color-coded status (safe/warning/danger)
- Visual progress bars

### ✅ Todo List

**Minimal Design:**
- No due dates or priority levels
- Drag-and-drop to reorder (implicit priority)
- Add, complete, delete tasks
- Separated pending/completed sections

**Technical:**
- @dnd-kit for smooth drag-and-drop
- Optimistic UI updates
- Touch and keyboard support

### 📝 Assignment Tracker

**Auto-Calculated Deadlines:**
- No manual due date entry
- System finds next lab day
- Due date = next lab day + 7 days

**Features:**
- Status tracking (pending/in-progress/completed)
- Estimated hours and marks weightage
- Weekly workload summary
- Convert assignment to multiple todos
- Deadline-based sorting

**Example:**
```
Subject: Data Structures (Lab: Tuesday)
Assignment created: Wednesday, Dec 20
Next lab day: Tuesday, Dec 26
Due date: Tuesday, Jan 2 (26th + 7 days)
```

## 🔌 API Documentation

See detailed API documentation in `backend/README.md`

### Key Endpoints

**Authentication:**
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/google`

**Subjects:**
- `GET /api/subjects`
- `POST /api/subjects`
- `PUT /api/subjects/:id`

**Notes:**
- `GET /api/notes`
- `POST /api/notes` (multipart/form-data)
- `GET /api/notes/:id/download`

**Todos:**
- `GET /api/todos`
- `POST /api/todos`
- `PUT /api/todos/reorder`

**Assignments:**
- `GET /api/assignments`
- `POST /api/assignments`
- `POST /api/assignments/:id/convert-to-todos`
- `GET /api/assignments/workload`

## 🎨 UI Components

All components follow the minimal black-and-white design:

- **Button**: Primary, secondary, danger variants
- **Input**: Clean with focus states
- **Card**: Subtle shadows, hover effects
- **Modal**: Slide-up animation
- **Select**: Consistent styling

## 🔒 Security

- JWT tokens with configurable expiration
- Password hashing with bcrypt (10 rounds)
- Helmet.js for security headers
- Rate limiting (100 req/15min)
- CORS configuration
- Input validation
- File type and size restrictions

## 📱 Responsive Design

- Desktop-first approach
- Adaptive layouts for tablets and mobile
- Touch-friendly interactions
- Consistent experience across devices

## 🛠 Development

### Backend

```bash
cd backend
npm run dev    # Development with nodemon
npm start      # Production
```

### Frontend

```bash
cd frontend
npm run dev      # Development
npm run build    # Production build
npm run preview  # Preview production build
```

## 🧪 Testing Workflow

1. **Register** a new account or login with Google
2. **Update Profile** with CGPA and credits
3. **Add Subjects** with credits and lab days
4. **Upload Notes** for subjects
5. **Check GPA** calculator requirements
6. **Track Attendance** by marking classes
7. **Create Todos** and reorder them
8. **Add Assignments** and watch auto-calculated due dates
9. **Convert Assignment** to multiple todos

## 📦 Production Deployment

### Backend

1. Set `NODE_ENV=production`
2. Use production MongoDB cluster
3. Configure proper CORS origins
4. Set strong JWT secret
5. Use environment-specific variables

### Frontend

1. Build: `npm run build`
2. Serve `dist/` folder with nginx/Apache
3. Configure API endpoint
4. Set up SSL certificate

### Recommendations

- MongoDB Atlas (database)
- Vercel/Netlify (frontend)
- Heroku/Railway (backend)
- Cloudinary (file storage, optional)

## 🐛 Common Issues

**MongoDB Connection:**
- Check connection string format
- Verify IP whitelist
- Ensure user permissions

**Google OAuth:**
- Verify redirect URIs
- Check credentials
- Enable Google+ API

**File Uploads:**
- Check upload directory permissions
- Verify file size limits
- Ensure correct file types

## 📈 Future Enhancements

- Calendar view for assignments
- Email notifications for deadlines
- Study session timer
- Grade tracking per subject
- Export data as PDF/Excel
- Dark mode toggle
- Mobile app (React Native)

## 👥 Contributing

This is a production-ready template. Feel free to:

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Open pull request

## 📄 License

MIT License - feel free to use for personal or commercial projects.

## 🙏 Acknowledgments

- Built with modern web technologies
- Inspired by minimal design principles
- Focused on student productivity

---

**Built with ❤️ for students who value simplicity and productivity.**

For detailed documentation, see:
- [Backend Documentation](backend/README.md)
- [Frontend Documentation](frontend/README.md)

# Study Management Backend API

Node.js/Express backend for a comprehensive study management platform with JWT authentication, AI-powered study assistant, and file management.

## 📋 Features

- **JWT Authentication** with email/password
- **MongoDB** database with Mongoose ODM
- **RESTful API** architecture
- **File Upload** support for PDF and DOCX files (up to 10MB)
- **AI Study Assistant** powered by OpenRouter API
- **Smart GPA calculation** based on target CGPA
- **Attendance tracking** with safe bunk calculations
- **Security** with Helmet, bcrypt, and rate limiting

## 🚀 Quick Start

### Prerequisites

- Node.js v16 or higher
- MongoDB (local or MongoDB Atlas)
- OpenRouter API key (for AI features)

### Installation

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from template:
```bash
cp .env.example .env
```

4. Configure environment variables in `.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/study-management
JWT_SECRET=your_secure_random_jwt_secret
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:5173
MAX_FILE_SIZE=10485760
UPLOAD_PATH=./uploads
OPENROUTER_API_KEY=your_openrouter_api_key
SITE_URL=http://localhost:5173
SITE_NAME=Study Management System
```

### MongoDB Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Create a database user
4. Whitelist your IP address (or use 0.0.0.0/0 for development)
5. Get connection string and add to `.env`

### Google OAuth Setup (Optional)

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URI: `http://localhost:5000/api/auth/google/callback`
6. Add Client ID and Secret to `.env`

### Run Development Server

```bash
npm run dev
```

Server will start on `http://localhost:5000`

### Run Production Server

```bash
npm start
```

## 📁 Project Structure

```
backend/
├── models/           # MongoDB schemas
│   ├── User.js
│   ├── Subject.js
│   ├── Note.js
│   ├── Todo.js
│   └── Assignment.js
├── controllers/      # Route handlers
│   ├── authController.js
│   ├── subjectController.js
│   ├── noteController.js
│   ├── todoController.js
│   └── assignmentController.js
├── routes/          # API routes
│   ├── authRoutes.js
│   ├── subjectRoutes.js
│   ├── noteRoutes.js
│   ├── todoRoutes.js
│   └── assignmentRoutes.js
├── middleware/      # Custom middleware
│   ├── auth.js
│   ├── error.js
│   └── validation.js
├── utils/          # Helper functions
│   ├── generateToken.js
│   ├── fileUpload.js
│   ├── helpers.js
│   └── passport.js
├── uploads/        # Uploaded files storage
└── server.js       # App entry point
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)
- `PUT /api/auth/profile` - Update profile (protected)
- `GET /api/auth/google` - Google OAuth login
- `GET /api/auth/google/callback` - Google OAuth callback

### Subjects
- `GET /api/subjects` - Get all subjects (protected)
- `POST /api/subjects` - Create subject (protected)
- `GET /api/subjects/:id` - Get single subject (protected)
- `PUT /api/subjects/:id` - Update subject (protected)
- `DELETE /api/subjects/:id` - Delete subject (protected)
- `POST /api/subjects/:id/mark-attendance` - Mark attendance (protected)
- `GET /api/subjects/gpa/calculate` - Calculate GPA (protected)

### Notes
- `GET /api/notes` - Get all notes (protected)
- `POST /api/notes` - Upload note (protected)
- `GET /api/notes/:id` - Get single note (protected)
- `DELETE /api/notes/:id` - Delete note (protected)
- `GET /api/notes/:id/download` - Download note file (protected)

### Todos
- `GET /api/todos` - Get all todos (protected)
- `POST /api/todos` - Create todo (protected)
- `PUT /api/todos/:id` - Update todo (protected)
- `DELETE /api/todos/:id` - Delete todo (protected)
- `PUT /api/todos/reorder` - Reorder todos (protected)

### AI Study Assistant
- `POST /api/ai/study-assistant` (protected, rate limited 10/min per user)
	- Body: `{ "message": "your request" }`
	- Injects academic context (subjects, credits, attendance, assignments, todos, CGPA)
	- Calls DeepSeek-R1 with deterministic params (temperature 0.2, max tokens 600)
	- Does not persist conversation data

### Assignments
- `GET /api/assignments` - Get all assignments (protected)
- `POST /api/assignments` - Create assignment (protected)
- `GET /api/assignments/:id` - Get single assignment (protected)
- `PUT /api/assignments/:id` - Update assignment (protected)
- `DELETE /api/assignments/:id` - Delete assignment (protected)
- `POST /api/assignments/:id/convert-to-todos` - Convert to todos (protected)
- `GET /api/assignments/workload` - Get workload summary (protected)

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Helmet.js for security headers
- Rate limiting (100 requests per 15 minutes)
- CORS configuration
- Input validation with express-validator

## 📊 Database Models

### User
- Name, email, password
- Google OAuth integration
- CGPA tracking (previous, target, completed credits)

### Subject
- Name, code, semester, credits
- Lab days for assignment calculation
- Attendance tracking (total/attended classes)
- Virtual fields for attendance %

### Note
- Title, type (note/question-paper)
- File metadata (URL, type, size)
- Subject and semester organization

### Todo
- Title, completed status
- Order field for drag-and-drop

### Assignment
- Title, subject, dates
- Status tracking
- Estimated hours, marks weightage
- Related todos

## 🛠 Development

### Available Scripts

- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server

### Environment Variables

All required environment variables are documented in `.env.example`

For the AI assistant, set:

```env
DEEPSEEK_API_KEY=your_deepseek_api_key
```

If missing, the endpoint returns `500` with `DeepSeek API key not configured`.

## 📝 Notes

- Uploaded files are stored in `uploads/` directory
- Maximum file size: 10MB
- Supported file formats: PDF, DOCX
- Assignment due dates auto-calculated based on subject lab days
- GPA calculation considers credits weightage

## 🐛 Troubleshooting

**MongoDB Connection Error:**
- Check your connection string
- Verify IP whitelist in MongoDB Atlas
- Ensure database user has correct permissions

**File Upload Error:**
- Check `uploads/` directory exists and has write permissions
- Verify file size is under 10MB
- Ensure file format is PDF or DOCX

**Google OAuth Error:**
- Verify credentials in Google Cloud Console
- Check redirect URI is correctly configured
- Ensure Google+ API is enabled

## 📄 License

MIT

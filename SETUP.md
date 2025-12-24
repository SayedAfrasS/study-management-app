# Setup Instructions

This guide will help you set up the Study Management Application on your local machine.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **MongoDB** - Choose one:
  - Local installation - [Download](https://www.mongodb.com/try/download/community)
  - MongoDB Atlas (cloud) - [Sign up](https://www.mongodb.com/cloud/atlas)
- **Git** - [Download](https://git-scm.com/)

## Step 1: Clone the Repository

```bash
git clone <your-repository-url>
cd "Study website"
```

## Step 2: Backend Setup

### 2.1 Install Backend Dependencies

```bash
cd backend
npm install
```

### 2.2 Configure Environment Variables

Create a `.env` file in the `backend/` directory:

```bash
cp .env.example .env
```

Edit the `.env` file with your configuration:

```env
# Server Configuration
PORT=5000

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/study-management

# JWT Secret (generate using command below)
JWT_SECRET=your_generated_secret_here
JWT_EXPIRE=7d

# CORS Configuration
FRONTEND_URL=http://localhost:5173

# File Upload Configuration
MAX_FILE_SIZE=10485760
UPLOAD_PATH=./uploads

# OpenRouter AI (Get from https://openrouter.ai/)
OPENROUTER_API_KEY=your_api_key_here
SITE_URL=http://localhost:5173
SITE_NAME=Study Management System
```

### 2.3 Generate JWT Secret

Run this command to generate a secure JWT secret:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Copy the output and paste it as your `JWT_SECRET` in `.env`

### 2.4 Set Up MongoDB

#### Option A: Local MongoDB

If you have MongoDB installed locally:

```env
MONGODB_URI=mongodb://localhost:27017/study-management
```

Make sure MongoDB is running:

```bash
# Windows (Run as Administrator)
net start MongoDB

# macOS/Linux
sudo systemctl start mongod
```

#### Option B: MongoDB Atlas (Cloud)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for a free account
3. Create a new cluster (free tier)
4. Create a database user:
   - Click "Database Access" → "Add New Database User"
   - Choose password authentication
   - Save the username and password
5. Whitelist your IP:
   - Click "Network Access" → "Add IP Address"
   - Click "Allow Access from Anywhere" (for development)
   - Click "Confirm"
6. Get connection string:
   - Click "Database" → "Connect"
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user password
   - Replace `<dbname>` with `study-management`

Example:
```env
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/study-management?retryWrites=true&w=majority
```

### 2.5 Set Up OpenRouter API (for AI Features)

1. Visit [OpenRouter](https://openrouter.ai/)
2. Sign up for a free account
3. Go to Keys section
4. Create a new API key
5. Copy the key and add to `.env`:

```env
OPENROUTER_API_KEY=sk-or-v1-xxxxxxxxxxxxxxxxxxxxxxxx
```

The app uses the free DeepSeek model, so no charges apply.

### 2.6 Create Upload Directory

```bash
mkdir -p uploads/notes uploads/question-papers
```

### 2.7 Start Backend Server

```bash
npm run dev
```

You should see:
```
Server running on port 5000
MongoDB connected successfully
```

## Step 3: Frontend Setup

### 3.1 Install Frontend Dependencies

Open a new terminal window:

```bash
cd frontend
npm install
```

### 3.2 Configure Frontend (Optional)

The frontend uses proxy configuration in `vite.config.js` for API calls, so no `.env` is needed for local development.

For production deployment, create `frontend/.env`:

```env
VITE_API_URL=https://your-backend-api.com
```

### 3.3 Start Frontend Server

```bash
npm run dev
```

You should see:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
```

## Step 4: Access the Application

1. Open your browser
2. Go to [http://localhost:5173](http://localhost:5173)
3. Create a new account or login

## Step 5: Test the Application

1. **Register/Login**: Create an account with email and password
2. **Profile**: Update your profile with CGPA and completed credits
3. **Subjects**: Add subjects with credits and attendance requirements
4. **Notes**: Upload PDF or DOCX files for your subjects
5. **Attendance**: Mark attendance for classes
6. **GPA Calculator**: Check required GPA for target CGPA
7. **Todos**: Create and organize tasks
8. **AI Assistant**: Ask for study guidance and tips

## Troubleshooting

### Backend won't start

**Error: MongoDB connection failed**
- Check if MongoDB is running (local) or connection string is correct (Atlas)
- Verify network access in MongoDB Atlas
- Check username/password in connection string

**Error: Port 5000 is already in use**
- Change `PORT` in `.env` to another port (e.g., 5001)
- Or stop the process using port 5000

**Error: JWT_SECRET is not defined**
- Make sure `.env` file exists in `backend/` directory
- Verify `JWT_SECRET` is set in `.env`

### Frontend won't start

**Error: Port 5173 is already in use**
- Stop the process using port 5173
- Or edit `vite.config.js` to use a different port

**Error: Cannot connect to API**
- Make sure backend is running on port 5000
- Check proxy configuration in `vite.config.js`

### AI Features not working

**Error: OpenRouter API error**
- Verify `OPENROUTER_API_KEY` is set correctly in `.env`
- Check if the API key is valid at [OpenRouter dashboard](https://openrouter.ai/)
- Make sure the key starts with `sk-or-v1-`

### File uploads not working

**Error: Cannot upload files**
- Check if `uploads/notes` and `uploads/question-papers` directories exist
- Verify `UPLOAD_PATH` in `.env` is set to `./uploads`
- Ensure file size is under 10MB
- Check file type (only PDF and DOCX are allowed)

### General Issues

**Clear and restart:**
```bash
# Backend
cd backend
rm -rf node_modules
npm install
npm run dev

# Frontend
cd frontend
rm -rf node_modules
npm install
npm run dev
```

## Development Commands

### Backend

```bash
npm run dev      # Start with nodemon (auto-restart)
npm start        # Start in production mode
```

### Frontend

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## Next Steps

- Explore all features of the application
- Customize the UI in `frontend/src/`
- Add more subjects and track your academic progress
- Use the AI Study Assistant for personalized guidance
- Deploy to production (see main README.md)

## Need Help?

- Check the main [README.md](README.md) for detailed features
- Open an issue on GitHub
- Review backend [API documentation](backend/README.md)

---

Happy studying! 🎓

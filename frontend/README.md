# Study Management Web Application - Frontend

Production-ready React frontend with minimal black-and-white UI design.

## 📋 Features

- **Modern React** with Vite for fast development
- **Tailwind CSS** for styling (black & white palette)
- **React Router** for navigation
- **JWT Authentication** with Google OAuth
- **Drag-and-drop** todos with @dnd-kit
- **Responsive design** (desktop first, mobile friendly)
- **Smooth animations** and transitions

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- Backend server running on `http://localhost:5000`

### Installation

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

Frontend will start on `http://localhost:5173`

### Build for Production

```bash
npm run build
```

Build output will be in `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/      # Reusable UI components
│   │   ├── Layout.jsx
│   │   ├── PrivateRoute.jsx
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── Card.jsx
│   │   ├── Modal.jsx
│   │   └── Select.jsx
│   ├── pages/          # Page components
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── GoogleAuthCallback.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Subjects.jsx
│   │   ├── Notes.jsx
│   │   ├── GPA.jsx
│   │   ├── Attendance.jsx
│   │   ├── Todos.jsx
│   │   ├── Assignments.jsx
│   │   └── Profile.jsx
│   ├── services/       # API service functions
│   │   ├── authService.js
│   │   ├── subjectService.js
│   │   ├── noteService.js
│   │   ├── todoService.js
│   │   └── assignmentService.js
│   ├── context/        # React context
│   │   └── AuthContext.jsx
│   ├── hooks/          # Custom hooks (future use)
│   ├── App.jsx         # Root component
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

## 🎨 Design System

### Color Palette

- **Black**: #000000 (primary actions, headings)
- **White**: #FFFFFF (background)
- **Gray Scale**: 50-900 (borders, secondary text, states)

### Typography

- Font: Inter (Google Fonts)
- Hierarchy: Clear distinction between headings and body text

### Components

All components follow minimal black-and-white design:

- **Button**: Primary (black), Secondary (white with border), Danger (dark gray)
- **Input**: Clean borders, black focus ring
- **Card**: White background with subtle shadow
- **Modal**: Centered overlay with slide-up animation

### Animations

- Fade in: 0.3s ease
- Slide up: 0.3s ease-out
- Smooth transitions on hover states

## 📱 Pages Overview

### Authentication
- **Login**: Email/password + Google OAuth
- **Register**: Create new account
- **Google Callback**: Handle OAuth redirect

### Dashboard
- Overview of all modules
- Quick stats (CGPA, credits)
- Navigation cards

### Subjects
- Add/Edit/Delete subjects
- Configure credits, semester, lab days
- Set minimum attendance percentage

### Notes & Question Papers
- Upload PDF/DOCX files
- Filter by type, subject, semester
- Download files

### GPA Calculator
- Display required GPA for target CGPA
- Show subject credit distribution
- Visual progress indicators
- Tips and insights

### Attendance Tracker
- Mark present/absent for each class
- Real-time attendance percentage
- Safe bunk count calculation
- Classes needed to reach minimum %
- Color-coded status (safe/warning/danger)

### Todo List
- Drag-and-drop reordering
- Add/complete/delete todos
- Separated pending and completed sections
- Minimal interface

### Assignments
- Auto-calculated due dates based on lab days
- Status tracking (pending/in-progress/completed)
- Convert assignments to multiple todos
- Workload summary (this week)
- Deadline alerts

### Profile
- Update name and academic info
- Set previous CGPA, completed credits, target CGPA
- Email display (read-only)

## 🔧 Configuration

### Vite Config

- React plugin enabled
- Proxy configured for `/api` to `http://localhost:5000`

### Tailwind Config

- Custom color palette (black, white, grays)
- Custom animations (fade-in, slide-up, slide-down)
- Inter font family

## 🌐 API Integration

All API calls are made through service files in `src/services/`:

- Axios for HTTP requests
- JWT token stored in localStorage
- Automatic authorization header injection
- Error handling

## 🔐 Authentication Flow

1. User logs in with email/password or Google
2. Backend returns JWT token
3. Token stored in localStorage
4. Token sent in Authorization header for all requests
5. AuthContext manages user state globally
6. PrivateRoute component protects authenticated routes

## 📊 State Management

- **AuthContext**: Global user state and auth functions
- **Local State**: Component-level state with useState
- **No Redux**: Keep it simple and maintainable

## 🎯 Key Features Implementation

### Draggable Todos
- Uses @dnd-kit library
- Sortable vertical list
- Touch and keyboard support
- Optimistic UI updates

### GPA Calculation
- Formula: (Previous CGPA × Completed Credits + Required GPA × Current Credits) / Total Credits
- Highlights achievability
- Credit weightage visualization

### Attendance Tracking
- Formulas:
  - Percentage: (Attended / Total) × 100
  - Safe Bunks: Attended - (Minimum% × Total)
  - Classes Needed: (Minimum% × Total - Attended) / (1 - Minimum%)

### Assignment Due Dates
- Auto-calculated based on subject's lab days
- Next lab day + 7 days
- No manual date entry

## 🛠 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Adding New Pages

1. Create component in `src/pages/`
2. Add route in `App.jsx`
3. Add navigation link in `Layout.jsx` (if needed)

### Adding New API Calls

1. Add function in appropriate service file
2. Use async/await pattern
3. Handle errors appropriately

## 📱 Responsive Design

- Desktop first approach
- Breakpoints:
  - sm: 640px
  - md: 768px
  - lg: 1024px
  - xl: 1280px
- Grid layouts adapt to screen size
- Mobile-friendly navigation

## ⚡ Performance

- Vite for fast HMR
- Code splitting with React.lazy (can be added)
- Optimized Tailwind CSS (purges unused styles)
- Minimal dependencies

## 🐛 Troubleshooting

**API Connection Error:**
- Ensure backend is running on port 5000
- Check Vite proxy configuration
- Verify CORS settings in backend

**Authentication Error:**
- Clear localStorage and try logging in again
- Check JWT token expiration
- Verify Google OAuth credentials

**File Upload Error:**
- Check file size (max 10MB)
- Verify file format (PDF/DOCX only)
- Ensure backend upload directory has write permissions

## 🎨 Customization

### Changing Colors

Edit `tailwind.config.js`:
```js
theme: {
  extend: {
    colors: {
      // Add your custom colors
    }
  }
}
```

### Adding Animations

Edit `tailwind.config.js` under `animation` and `keyframes`.

## 📄 License

MIT

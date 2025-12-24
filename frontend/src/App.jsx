import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Notes from './pages/Notes';
import GPA from './pages/GPA';
import Attendance from './pages/Attendance';
import Todos from './pages/Todos';
import Subjects from './pages/Subjects';
import Profile from './pages/Profile';
import StudyAssistant from './pages/StudyAssistant';

// Components
import Layout from './components/Layout';
import PrivateRoute from './components/PrivateRoute';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Private routes */}
          <Route path="/" element={<PrivateRoute><Layout /></PrivateRoute>}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="subjects" element={<Subjects />} />
            <Route path="notes" element={<Notes />} />
            <Route path="gpa" element={<GPA />} />
            <Route path="attendance" element={<Attendance />} />
            <Route path="todos" element={<Todos />} />
            <Route path="profile" element={<Profile />} />
            <Route path="assistant" element={<StudyAssistant />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;

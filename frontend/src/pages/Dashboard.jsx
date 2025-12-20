import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Card from '../components/Card';

const Dashboard = () => {
  const { user } = useContext(AuthContext);

  const modules = [
    { name: 'Subjects', path: '/subjects', icon: '📚', description: 'Manage your subjects' },
    { name: 'Notes & Papers', path: '/notes', icon: '📄', description: 'Upload and view notes' },
    { name: 'GPA Calculator', path: '/gpa', icon: '📊', description: 'Track your academic performance' },
    { name: 'Attendance', path: '/attendance', icon: '✓', description: 'Monitor class attendance' },
    { name: 'Todo List', path: '/todos', icon: '✅', description: 'Organize your tasks' },
  ];

  return (
    <div className="page-container">
      <div className="mb-8">
        <h1 className="page-title">Welcome back, {user?.name}</h1>
        <p className="text-gray-600">Manage your academic life in one place</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {modules.map((module) => (
          <Link key={module.path} to={module.path}>
            <Card className="h-full hover:border-black transition-all duration-200 cursor-pointer">
              <div className="flex items-start gap-4">
                <div className="text-4xl">{module.icon}</div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-black mb-1">{module.name}</h3>
                  <p className="text-sm text-gray-600">{module.description}</p>
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>

    </div>
  );
};

export default Dashboard;

import { useState, useEffect } from 'react';
import { getSubjects, markAttendance } from '../services/subjectService';
import Card from '../components/Card';
import Button from '../components/Button';

const Attendance = () => {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDay, setSelectedDay] = useState('');

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  useEffect(() => {
    // Set current day as default
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
    setSelectedDay(today);
    fetchSubjects();
  }, []);

  const fetchSubjects = async () => {
    try {
      const data = await getSubjects();
      setSubjects(data.filter(s => s.isActive));
    } catch (error) {
      console.error('Error fetching subjects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAttendance = async (subjectId, attended) => {
    try {
      await markAttendance(subjectId, attended);
      fetchSubjects();
    } catch (error) {
      console.error('Error marking attendance:', error);
    }
  };

  const getAttendanceStatus = (percentage, minimum) => {
    if (percentage >= minimum) return 'safe';
    if (percentage >= minimum - 5) return 'warning';
    return 'danger';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'safe': return 'bg-gray-900 text-white';
      case 'warning': return 'bg-gray-400 text-black';
      case 'danger': return 'bg-gray-200 text-black';
      default: return 'bg-gray-100';
    }
  };

  if (loading) {
    return (
      <div className="page-container">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
        </div>
      </div>
    );
  }

  // Filter subjects by selected day
  const filteredSubjects = selectedDay 
    ? subjects.filter(subject => subject.days && subject.days.includes(selectedDay))
    : subjects;

  return (
    <div className="page-container">
      <h1 className="page-title">Attendance Tracker</h1>

      {/* Day Selector */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Select Day</label>
        <div className="flex flex-wrap gap-2">
          {daysOfWeek.map(day => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`px-4 py-2 rounded-lg border-2 transition-all ${
                selectedDay === day
                  ? 'bg-black text-white border-black'
                  : 'bg-white text-black border-gray-300 hover:border-black'
              }`}
            >
              {day}
            </button>
          ))}
        </div>
      </div>

      {filteredSubjects.length === 0 ? (
        <Card>
          <p className="text-center text-gray-600">
            {subjects.length === 0 
              ? 'No active subjects found. Add subjects from the Subjects page to track attendance.'
              : `No subjects scheduled for ${selectedDay}. Select another day or add days to your subjects.`
            }
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredSubjects.map((subject) => {
            const percentage = subject.attendancePercentage || 0;
            const status = getAttendanceStatus(percentage, subject.minimumAttendance);
            
            return (
              <Card key={subject._id}>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-semibold text-lg text-black">{subject.name}</h3>
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-full ${getStatusColor(status)}`}>
                    {status === 'safe' ? 'Safe' : status === 'warning' ? 'Caution' : 'Danger'}
                  </span>
                </div>

                {/* Attendance Stats */}
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-black">{subject.attendedClasses}</p>
                    <p className="text-xs text-gray-600">Attended</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-black">{subject.totalClasses}</p>
                    <p className="text-xs text-gray-600">Total</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-black">{percentage.toFixed(1)}%</p>
                    <p className="text-xs text-gray-600">Percentage</p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-xs text-gray-600 mb-1">
                    <span>Minimum: {subject.minimumAttendance}%</span>
                    <span>Current: {percentage.toFixed(1)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-300 ${
                        status === 'safe' ? 'bg-black' : status === 'warning' ? 'bg-gray-600' : 'bg-gray-400'
                      }`}
                      style={{ width: `${Math.min(percentage, 100)}%` }}
                    />
                  </div>
                </div>

                {/* Insights */}
                <div className="mb-4 p-3 bg-gray-50 rounded-lg text-sm">
                  {percentage >= subject.minimumAttendance ? (
                    <p className="text-gray-700">
                      Safe to bunk: <span className="font-semibold text-black">{subject.safeBunkCount} {subject.safeBunkCount === 1 ? 'class' : 'classes'}</span>
                    </p>
                  ) : (
                    <p className="text-gray-700">
                      Need to attend: <span className="font-semibold text-black">{subject.classesNeeded} more {subject.classesNeeded === 1 ? 'class' : 'classes'}</span>
                    </p>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <Button 
                    variant="primary"
                    onClick={() => handleMarkAttendance(subject._id, true)}
                    className="flex-1 text-sm"
                  >
                    Present
                  </Button>
                  <Button 
                    variant="secondary"
                    onClick={() => handleMarkAttendance(subject._id, false)}
                    className="flex-1 text-sm"
                  >
                    Absent
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Attendance;

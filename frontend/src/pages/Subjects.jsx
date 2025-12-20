import { useState, useEffect } from 'react';
import { getSubjects, createSubject, updateSubject, deleteSubject } from '../services/subjectService';
import Card from '../components/Card';
import Button from '../components/Button';
import Modal from '../components/Modal';
import Input from '../components/Input';
import Select from '../components/Select';

const Subjects = () => {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingSubject, setEditingSubject] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    semester: '',
    credits: '',
    days: [],
    minimumAttendance: 75
  });

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  useEffect(() => {
    fetchSubjects();
  }, []);

  const fetchSubjects = async () => {
    try {
      const data = await getSubjects();
      setSubjects(data);
    } catch (error) {
      console.error('Error fetching subjects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingSubject) {
        await updateSubject(editingSubject._id, formData);
      } else {
        await createSubject(formData);
      }
      setShowModal(false);
      resetForm();
      fetchSubjects();
    } catch (error) {
      console.error('Error saving subject:', error);
    }
  };

  const handleEdit = (subject) => {
    setEditingSubject(subject);
    setFormData({
      name: subject.name,
      semester: subject.semester,
      credits: subject.credits,
      days: subject.days || [],
      minimumAttendance: subject.minimumAttendance || 75
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this subject?')) {
      try {
        await deleteSubject(id);
        fetchSubjects();
      } catch (error) {
        console.error('Error deleting subject:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      semester: '',
      credits: '',
      days: [],
      minimumAttendance: 75
    });
    setEditingSubject(null);
  };

  const handleDayToggle = (day) => {
    setFormData(prev => ({
      ...prev,
      days: prev.days.includes(day)
        ? prev.days.filter(d => d !== day)
        : [...prev.days, day]
    }));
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

  return (
    <div className="page-container">
      <div className="flex justify-between items-center mb-6">
        <h1 className="page-title">Subjects</h1>
        <Button onClick={() => setShowModal(true)}>Add Subject</Button>
      </div>

      {subjects.length === 0 ? (
        <Card>
          <p className="text-center text-gray-600">No subjects added yet. Click "Add Subject" to get started.</p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects.map((subject) => (
            <Card key={subject._id}>
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-semibold text-lg text-black">{subject.name}</h3>
                </div>
                <span className="text-xs px-2 py-1 bg-gray-100 rounded">
                  Sem {subject.semester}
                </span>
              </div>
              
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Credits:</span>
                  <span className="font-medium">{subject.credits}</span>
                </div>
                {subject.days && subject.days.length > 0 && (
                  <div className="text-sm">
                    <span className="text-gray-600">Days: </span>
                    <span className="font-medium">{subject.days.join(', ')}</span>
                  </div>
                )}
              </div>

              <div className="flex gap-2">
                <Button variant="secondary" onClick={() => handleEdit(subject)} className="flex-1 text-sm">
                  Edit
                </Button>
                <Button variant="danger" onClick={() => handleDelete(subject._id)} className="flex-1 text-sm">
                  Delete
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal isOpen={showModal} onClose={() => { setShowModal(false); resetForm(); }} title={editingSubject ? 'Edit Subject' : 'Add Subject'}>
        <form onSubmit={handleSubmit}>
          <Input
            label="Subject Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            placeholder="e.g., Data Structures"
          />

          <Input
            label="Semester"
            type="number"
            value={formData.semester}
            onChange={(e) => setFormData({ ...formData, semester: e.target.value })}
            required
            min="1"
            placeholder="1"
          />

          <Input
            label="Credits"
            type="number"
            value={formData.credits}
            onChange={(e) => setFormData({ ...formData, credits: e.target.value })}
            required
            min="0"
            step="0.5"
            placeholder="3"
          />

          <Input
            label="Minimum Attendance %"
            type="number"
            value={formData.minimumAttendance}
            onChange={(e) => setFormData({ ...formData, minimumAttendance: e.target.value })}
            min="0"
            max="100"
            placeholder="75"
          />

          <div className="mb-4">
            <label className="label">Class Days</label>
            <div className="grid grid-cols-2 gap-2">
              {daysOfWeek.map(day => (
                <label key={day} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.days.includes(day)}
                    onChange={() => handleDayToggle(day)}
                    className="rounded border-gray-300 text-black focus:ring-black"
                  />
                  <span className="text-sm">{day}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex gap-2 mt-6">
            <Button type="submit" className="flex-1">
              {editingSubject ? 'Update' : 'Add'} Subject
            </Button>
            <Button 
              type="button" 
              variant="secondary" 
              onClick={() => { setShowModal(false); resetForm(); }}
              className="flex-1"
            >
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Subjects;

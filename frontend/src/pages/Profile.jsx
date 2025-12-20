import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { updateProfile } from '../services/authService';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';

const Profile = () => {
  const { user, updateUser } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [formData, setFormData] = useState({
    name: user?.name || '',
    previousCGPA: user?.previousCGPA || 0,
    totalCompletedCredits: user?.totalCompletedCredits || 0,
    targetCGPA: user?.targetCGPA || 8.5
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const updated = await updateProfile(formData);
      updateUser(updated);
      setMessage('Profile updated successfully!');
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Profile Settings</h1>

      <div className="max-w-2xl">
        <Card>
          <h2 className="section-title">Personal Information</h2>
          
          {message && (
            <div className={`mb-4 p-3 rounded-lg text-sm ${
              message.includes('success') 
                ? 'bg-gray-100 text-black' 
                : 'bg-gray-100 text-gray-800'
            }`}>
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <Input
              label="Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />

            <div className="mb-4">
              <label className="label">Email</label>
              <input
                type="email"
                value={user?.email}
                disabled
                className="input bg-gray-50 text-gray-500 cursor-not-allowed"
              />
              <p className="mt-1 text-xs text-gray-500">Email cannot be changed</p>
            </div>

            <h3 className="section-title mt-6">Academic Information</h3>

            <Input
              label="Previous CGPA"
              type="number"
              value={formData.previousCGPA}
              onChange={(e) => setFormData({ ...formData, previousCGPA: parseFloat(e.target.value) || 0 })}
              min="0"
              max="10"
              step="0.01"
            />

            <Input
              label="Total Completed Credits"
              type="number"
              value={formData.totalCompletedCredits}
              onChange={(e) => setFormData({ ...formData, totalCompletedCredits: parseInt(e.target.value) || 0 })}
              min="0"
            />

            <Input
              label="Target CGPA"
              type="number"
              value={formData.targetCGPA}
              onChange={(e) => setFormData({ ...formData, targetCGPA: parseFloat(e.target.value) || 0 })}
              min="0"
              max="10"
              step="0.01"
            />

            <Button type="submit" disabled={loading} className="mt-6">
              {loading ? 'Saving...' : 'Save Changes'}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default Profile;

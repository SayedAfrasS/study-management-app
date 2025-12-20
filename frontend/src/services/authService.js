import axios from 'axios';

const API_URL = '/api/auth';

export const updateProfile = async (profileData) => {
  const response = await axios.put(`${API_URL}/profile`, profileData);
  return response.data;
};

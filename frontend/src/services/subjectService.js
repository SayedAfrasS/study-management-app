import axios from 'axios';

const API_URL = '/api/subjects';

export const getSubjects = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const getSubject = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

export const createSubject = async (subjectData) => {
  const response = await axios.post(API_URL, subjectData);
  return response.data;
};

export const updateSubject = async (id, subjectData) => {
  const response = await axios.put(`${API_URL}/${id}`, subjectData);
  return response.data;
};

export const deleteSubject = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};

export const markAttendance = async (id, attended) => {
  const response = await axios.post(`${API_URL}/${id}/mark-attendance`, { attended });
  return response.data;
};

export const updateAttendance = async (id, attendanceData) => {
  const response = await axios.put(`${API_URL}/${id}/attendance`, attendanceData);
  return response.data;
};

export const calculateGPA = async (semester) => {
  const response = await axios.get(`${API_URL}/gpa/calculate`, {
    params: semester ? { semester } : {}
  });
  return response.data;
};

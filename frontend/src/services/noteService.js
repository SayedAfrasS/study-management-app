import axios from 'axios';

const API_URL = '/api/notes';

export const getNotes = async (filters = {}) => {
  const response = await axios.get(API_URL, { params: filters });
  return response.data;
};

export const getNote = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

export const uploadNote = async (formData) => {
  const response = await axios.post(API_URL, formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
  return response.data;
};

export const deleteNote = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};

export const downloadNote = async (id, fileName) => {
  const response = await axios.get(`${API_URL}/${id}/download`, {
    responseType: 'blob'
  });
  
  // Create download link
  const url = window.URL.createObjectURL(new Blob([response.data]));
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', fileName);
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
};

// Preview file in modal (for PDFs)
export const previewNote = async (id) => {
  const response = await axios.get(`${API_URL}/${id}/preview`, {
    responseType: 'blob'
  });
  
  // Return blob URL for use in iframe
  const blob = new Blob([response.data], { type: 'application/pdf' });
  return window.URL.createObjectURL(blob);
};

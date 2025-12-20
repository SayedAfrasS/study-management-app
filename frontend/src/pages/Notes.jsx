import { useState, useEffect } from 'react';
import { getNotes, uploadNote, deleteNote, downloadNote, previewNote } from '../services/noteService';
import { getSubjects } from '../services/subjectService';
import Card from '../components/Card';
import Button from '../components/Button';
import Modal from '../components/Modal';
import Select from '../components/Select';

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [filter, setFilter] = useState({ type: '', subject: '', semester: '' });
  const [formData, setFormData] = useState({
    title: '',
    type: 'note',
    subject: '',
    semester: '',
    file: null
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [notesData, subjectsData] = await Promise.all([
        getNotes(),
        getSubjects()
      ]);
      setNotes(notesData);
      setSubjects(subjectsData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.file) {
      alert('Please select a file');
      return;
    }

    const data = new FormData();
    data.append('title', formData.title);
    data.append('type', formData.type);
    data.append('subject', formData.subject);
    data.append('semester', formData.semester);
    data.append('file', formData.file);

    try {
      setUploading(true);
      setUploadProgress(0);
      await uploadNote(data);
      setShowModal(false);
      resetForm();
      fetchData();
      alert('File uploaded successfully!');
    } catch (error) {
      console.error('Error uploading note:', error);
      alert(error.response?.data?.message || 'Failed to upload file');
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this file?')) {
      try {
        await deleteNote(id);
        fetchData();
      } catch (error) {
        console.error('Error deleting note:', error);
      }
    }
  };

  const handleDownload = async (id, fileName) => {
    try {
      await downloadNote(id, fileName);
    } catch (error) {
      console.error('Error downloading note:', error);
      alert('Failed to download file');
    }
  };

  const handlePreview = async (id, fileType) => {
    try {
      if (fileType === 'pdf') {
        const url = await previewNote(id);
        setPreviewUrl(url);
        setShowPreviewModal(true);
      } else {
        alert('Preview is only available for PDF files. Please download to view DOCX files.');
      }
    } catch (error) {
      console.error('Error previewing note:', error);
      const errorMessage = error.message || 'Failed to preview file. Please try downloading instead.';
      alert(errorMessage);
    }
  };

  const closePreview = () => {
    if (previewUrl) {
      window.URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }
    setShowPreviewModal(false);
  };

  const resetForm = () => {
    setFormData({
      title: '',
      type: 'note',
      subject: '',
      semester: '',
      file: null
    });
    setUploadProgress(0);
  };

  const filteredNotes = notes.filter(note => {
    if (filter.type && note.type !== filter.type) return false;
    if (filter.subject && note.subject._id !== filter.subject) return false;
    if (filter.semester && note.semester !== parseInt(filter.semester)) return false;
    return true;
  });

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
        <h1 className="page-title">Notes & Question Papers</h1>
        <Button onClick={() => setShowModal(true)}>Upload File</Button>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Select
            label="Type"
            value={filter.type}
            onChange={(e) => setFilter({ ...filter, type: e.target.value })}
            options={[
              { value: 'note', label: 'Notes' },
              { value: 'question-paper', label: 'Question Papers' }
            ]}
          />
          <Select
            label="Subject"
            value={filter.subject}
            onChange={(e) => setFilter({ ...filter, subject: e.target.value })}
            options={subjects.map(s => ({ value: s._id, label: s.name }))}
          />
          <Select
            label="Semester"
            value={filter.semester}
            onChange={(e) => setFilter({ ...filter, semester: e.target.value })}
            options={[...new Set(notes.map(n => n.semester))].map(s => ({ value: s, label: `Semester ${s}` }))}
          />
        </div>
      </Card>

      {/* Notes List */}
      {filteredNotes.length === 0 ? (
        <Card>
          <p className="text-center text-gray-600">No files found. Upload your first file to get started.</p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNotes.map((note) => (
            <Card key={note._id}>
              <div className="mb-3">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-black">{note.title}</h3>
                  <span className="text-xs px-2 py-1 bg-gray-100 rounded uppercase">
                    {note.fileType}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{note.subject.name}</p>
                <p className="text-xs text-gray-500 mt-1">Semester {note.semester}</p>
              </div>

              <div className="flex gap-2">
                {note.fileType === 'pdf' && (
                  <Button 
                    variant="primary" 
                    onClick={() => handlePreview(note._id, note.fileType)}
                    className="flex-1 text-sm"
                  >
                    Preview
                  </Button>
                )}
                <Button 
                  variant="secondary" 
                  onClick={() => handleDownload(note._id, note.fileName)}
                  className="flex-1 text-sm"
                >
                  Download
                </Button>
                <Button 
                  variant="danger" 
                  onClick={() => handleDelete(note._id)}
                  className="text-sm px-3"
                >
                  Delete
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Upload Modal */}
      <Modal isOpen={showModal} onClose={() => { setShowModal(false); resetForm(); }} title="Upload File">
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="label">File Type</label>
            <select
              className="input"
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              required
            >
              <option value="note">Note</option>
              <option value="question-paper">Question Paper</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="label">Subject</label>
            <select
              className="input"
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              required
            >
              <option value="">Select Subject</option>
              {subjects.map(s => (
                <option key={s._id} value={s._id}>{s.name}</option>
              ))}
            </select>
          </div>

          <div className="mb-4">
            <label className="label">Title</label>
            <input
              type="text"
              className="input"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
              placeholder="e.g., Chapter 1 - Introduction"
            />
          </div>

          <div className="mb-4">
            <label className="label">Semester</label>
            <input
              type="number"
              className="input"
              value={formData.semester}
              onChange={(e) => setFormData({ ...formData, semester: e.target.value })}
              required
              min="1"
            />
          </div>

          <div className="mb-4">
            <label className="label">File (PDF or DOCX, max 10MB)</label>
            <input
              type="file"
              accept=".pdf,.docx,.doc"
              onChange={(e) => setFormData({ ...formData, file: e.target.files[0] })}
              className="input"
              required
              disabled={uploading}
            />
            {formData.file && (
              <p className="text-sm text-gray-600 mt-2">
                Selected: {formData.file.name} ({(formData.file.size / 1024 / 1024).toFixed(2)} MB)
              </p>
            )}
          </div>

          {uploading && (
            <div className="mb-4">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-black h-2 rounded-full transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                ></div>
              </div>
              <p className="text-sm text-gray-600 mt-1 text-center">Uploading... {uploadProgress}%</p>
            </div>
          )}

          <div className="flex gap-2">
            <Button type="submit" className="flex-1" disabled={uploading}>
              {uploading ? 'Uploading...' : 'Upload'}
            </Button>
            <Button 
              type="button" 
              variant="secondary" 
              onClick={() => { setShowModal(false); resetForm(); }}
              className="flex-1"
              disabled={uploading}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Modal>

      {/* PDF Preview Modal */}
      {showPreviewModal && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="flex min-h-screen items-center justify-center p-4">
            {/* Backdrop */}
            <div 
              className="fixed inset-0 bg-black bg-opacity-75"
              onClick={closePreview}
            />
            
            {/* Preview Container */}
            <div className="relative bg-white rounded-lg shadow-xl w-full max-w-6xl h-[90vh] flex flex-col">
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b">
                <h3 className="text-xl font-semibold text-black">PDF Preview</h3>
                <button
                  onClick={closePreview}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              {/* PDF Viewer */}
              <div className="flex-1 overflow-hidden p-4">
                {previewUrl && (
                  <iframe
                    src={previewUrl}
                    className="w-full h-full border-0 rounded"
                    title="PDF Preview"
                  />
                )}
              </div>
              
              {/* Footer */}
              <div className="p-4 border-t">
                <Button onClick={closePreview} variant="secondary" className="w-full">
                  Close Preview
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Notes;

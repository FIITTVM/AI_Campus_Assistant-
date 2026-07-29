import { useState } from 'react';
import axiosInstance from '../api/axiosInstance';

export default function DocumentUpload({ onUploadSuccess }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('syllabus');
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setMessage('Please choose a file first.');
      return;
    }

    // FormData is required for file uploads — this mirrors exactly what
    // we tested manually in Postman's "form-data" body type back in Part 2
    const formData = new FormData();
    formData.append('title', title);
    formData.append('category', category);
    formData.append('file', file);

    setUploading(true);
    setMessage('');
    try {
      const res = await axiosInstance.post('/documents/upload/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setMessage(`Uploaded successfully! ${res.data.chunks_created} chunks created.`);
      setTitle('');
      setFile(null);
      onUploadSuccess?.(); // tell the parent page to refresh the document list
    } catch (err) {
      setMessage('Upload failed. Make sure you are logged in as an admin.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h3>Upload a Document</h3>
      <input
        style={styles.input}
        type="text"
        placeholder="Document title (e.g. Semester 5 Syllabus)"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <select style={styles.input} value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="syllabus">Syllabus</option>
        <option value="timetable">Timetable</option>
        <option value="exam">Exam Updates</option>
        <option value="placement">Placement Info</option>
        <option value="circular">Circular</option>
        <option value="rules">Rules</option>
        <option value="other">Other</option>
      </select>
      <input
        style={styles.input}
        type="file"
        accept=".pdf"
        onChange={(e) => setFile(e.target.files[0])}
        required
      />
      <button style={styles.button} type="submit" disabled={uploading}>
        {uploading ? 'Uploading & Processing...' : 'Upload'}
      </button>
      {message && <p style={styles.message}>{message}</p>}
    </form>
  );
}

const styles = {
  form: { background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', maxWidth: '400px' },
  input: { width: '100%', padding: '10px', margin: '8px 0', borderRadius: '6px', border: '1px solid #ccc', boxSizing: 'border-box' },
  button: { width: '100%', padding: '10px', marginTop: '8px', background: '#4f46e5', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' },
  message: { marginTop: '10px', fontSize: '14px', color: '#333' },
};
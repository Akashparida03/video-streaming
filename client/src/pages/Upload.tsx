import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiUpload } from 'react-icons/fi';
import api from '../utils/api';
import toast from 'react-hot-toast';

const Upload = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', description: '' });
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUploading(true);
    const formData = new FormData();
    formData.append('title', form.title);
    formData.append('description', form.description);
    if (file) formData.append('video', file);
    try {
      await api.post('/videos', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success('Uploaded!');
      navigate('/');
    } catch { toast.error('Upload failed'); }
    setUploading(false);
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Upload Video</h1>
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 space-y-6">
        <div className="border-2 border-dashed border-gray-200 rounded-2xl p-12 text-center">
          <FiUpload className="mx-auto text-gray-400" size={40} />
          <p className="text-gray-500 mt-3">Drag and drop or click to upload</p>
          <input type="file" accept="video/*" onChange={e => setFile(e.target.files?.[0] || null)} className="mt-4" />
          {file && <p className="text-sm text-green-600 mt-2">{file.name}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Title</label>
          <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
          <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={4} className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 resize-none" />
        </div>
        <button type="submit" disabled={uploading} className="bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white px-8 py-3.5 rounded-xl font-semibold transition-colors">{uploading ? 'Uploading...' : 'Upload'}</button>
      </form>
    </div>
  );
};

export default Upload;

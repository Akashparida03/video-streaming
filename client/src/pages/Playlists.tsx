import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiPlus, FiPlay, FiList, FiX } from 'react-icons/fi';
import api from '../utils/api';
import toast from 'react-hot-toast';

const Playlists = () => {
  const [playlists, setPlaylists] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({ name: '', description: '', visibility: 'private' });

  useEffect(() => { api.get('/playlists').then(res => { setPlaylists(res.data.playlists || res.data || []); setLoading(false); }).catch(() => setLoading(false)); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/playlists', form);
      setPlaylists(prev => [data.playlist || data, ...prev]);
      toast.success('Playlist created');
      setShowCreate(false);
      setForm({ name: '', description: '', visibility: 'private' });
    } catch { toast.error('Failed'); }
  };

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin w-8 h-8 border-4 border-red-500 border-t-transparent rounded-full" /></div>;

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><FiList className="text-red-500" /> Playlists</h1>
        <button onClick={() => setShowCreate(true)} className="flex items-center gap-2 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-sm font-medium transition-colors">
          <FiPlus size={16} /> New Playlist
        </button>
      </div>

      {playlists.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
          <FiList className="mx-auto text-gray-300" size={48} />
          <p className="text-gray-500 mt-4">No playlists yet. Create your first!</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {playlists.map(playlist => (
            <div key={playlist._id} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              <div className="h-32 bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center relative">
                <FiPlay className="text-white/80" size={32} />
                <span className="absolute bottom-2 right-2 bg-black/70 text-white text-[10px] px-2 py-0.5 rounded">{playlist.videos?.length || 0} videos</span>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900">{playlist.name}</h3>
                <p className="text-sm text-gray-500 mt-1 line-clamp-2">{playlist.description || 'No description'}</p>
                <span className="inline-block mt-2 text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full capitalize">{playlist.visibility || 'private'}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {showCreate && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowCreate(false)}>
          <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">New Playlist</h2>
              <button onClick={() => setShowCreate(false)} className="text-gray-400 hover:text-gray-600"><FiX /></button>
            </div>
            <form onSubmit={handleCreate} className="space-y-4">
              <input placeholder="Playlist name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500" />
              <textarea placeholder="Description (optional)" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={2} className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 resize-none" />
              <select value={form.visibility} onChange={e => setForm({ ...form, visibility: e.target.value })} className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500">
                <option value="private">Private</option>
                <option value="public">Public</option>
                <option value="unlisted">Unlisted</option>
              </select>
              <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-semibold transition-colors">Create</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Playlists;

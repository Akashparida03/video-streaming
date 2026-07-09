import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiClock, FiPlay, FiTrash2 } from 'react-icons/fi';
import api from '../utils/api';
import toast from 'react-hot-toast';

const History = () => {
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { api.get('/videos/history').then(res => { setHistory(res.data.videos || res.data || []); setLoading(false); }).catch(() => setLoading(false)); }, []);

  const clearHistory = () => {
    api.delete('/videos/history').then(() => { setHistory([]); toast.success('History cleared'); }).catch(() => toast.error('Failed'));
  };

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin w-8 h-8 border-4 border-red-500 border-t-transparent rounded-full" /></div>;

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><FiClock className="text-red-500" /> Watch History</h1>
        {history.length > 0 && (
          <button onClick={clearHistory} className="flex items-center gap-1.5 text-sm text-red-600 hover:text-red-700 font-medium">
            <FiTrash2 size={14} /> Clear History
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
          <FiClock className="mx-auto text-gray-300" size={48} />
          <p className="text-gray-500 mt-4">No watch history yet</p>
        </div>
      ) : (
        <div className="space-y-4">
          {history.map(video => (
            <Link to={`/watch/${video._id}`} key={video._id} className="flex gap-4 bg-white rounded-xl border border-gray-100 shadow-sm p-3 hover:shadow-md transition-shadow">
              <div className="w-40 h-24 bg-gray-900 rounded-lg flex-shrink-0 flex items-center justify-center relative overflow-hidden">
                {video.thumbnail ? <img src={video.thumbnail} alt="" className="w-full h-full object-cover" /> : <FiPlay className="text-white/80" size={24} />}
                {video.duration && <span className="absolute bottom-1 right-1 bg-black/80 text-white text-[10px] px-1.5 py-0.5 rounded">{video.duration}</span>}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900 line-clamp-2">{video.title}</h3>
                <p className="text-sm text-gray-500 mt-1">{video.channel?.name || video.uploader?.name || 'Unknown Channel'}</p>
                <p className="text-xs text-gray-400 mt-1">{video.views || 0} views · Watched {new Date(video.watchedAt || video.updatedAt).toLocaleDateString()}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;

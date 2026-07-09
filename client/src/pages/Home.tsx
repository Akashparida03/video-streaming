import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiPlay, FiEye } from 'react-icons/fi';
import api from '../utils/api';

const Home = () => {
  const [videos, setVideos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { api.get('/videos').then(res => { setVideos(res.data.videos || res.data); setLoading(false); }).catch(() => setLoading(false)); }, []);

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin w-8 h-8 border-4 border-red-500 border-t-transparent rounded-full" /></div>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Trending</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {videos.map(v => (
          <Link to={`/watch/${v._id}`} key={v._id} className="group">
            <div className="relative aspect-video bg-gray-900 rounded-xl overflow-hidden mb-3">
              {v.thumbnail ? <img src={v.thumbnail} alt="" className="w-full h-full object-cover" /> : <div className="w-full h-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center"><FiPlay className="text-white" size={32} /></div>}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                <FiPlay className="text-white opacity-0 group-hover:opacity-100 transition-opacity" size={40} />
              </div>
              {v.duration && <span className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-0.5 rounded">{v.duration}</span>}
            </div>
            <h3 className="font-medium text-gray-900 line-clamp-2 text-sm">{v.title}</h3>
            <p className="text-xs text-gray-500 mt-1">{v.channel?.name || v.user?.name || 'Channel'}</p>
            <p className="text-xs text-gray-400 flex items-center gap-1"><FiEye size={12} />{v.views || 0} views</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Home;

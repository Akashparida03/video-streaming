import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiPlay, FiUsers } from 'react-icons/fi';
import api from '../utils/api';

const Channel = () => {
  const { id } = useParams();
  const [channel, setChannel] = useState<any>(null);
  const [videos, setVideos] = useState<any[]>([]);

  useEffect(() => {
    api.get(`/users/${id}`).then(res => setChannel(res.data)).catch(() => {});
    api.get(`/videos/user/${id}`).then(res => setVideos(res.data)).catch(() => { api.get(`/videos?user=${id}`).then(res => setVideos(res.data.videos || res.data)).catch(() => {}); });
  }, [id]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {channel && (
        <div className="bg-gradient-to-r from-red-500 to-red-700 rounded-2xl p-8 text-white mb-10">
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center text-3xl font-bold">{channel.name?.[0]}</div>
            <div>
              <h1 className="text-2xl font-bold">{channel.name}</h1>
              <p className="text-red-100 flex items-center gap-1 mt-1"><FiUsers size={14} />{channel.subscribers || 0} subscribers</p>
            </div>
          </div>
        </div>
      )}
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Videos</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {videos.map(v => (
          <Link to={`/watch/${v._id}`} key={v._id} className="group">
            <div className="relative aspect-video bg-gray-900 rounded-xl overflow-hidden mb-3">
              <div className="w-full h-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center"><FiPlay className="text-white" size={32} /></div>
            </div>
            <h3 className="font-medium text-gray-900 text-sm line-clamp-2">{v.title}</h3>
            <p className="text-xs text-gray-400 mt-1">{v.views || 0} views</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Channel;

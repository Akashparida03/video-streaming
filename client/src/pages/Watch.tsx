import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiThumbsUp, FiShare2, FiEye } from 'react-icons/fi';
import api from '../utils/api';
import toast from 'react-hot-toast';

const Watch = () => {
  const { id } = useParams();
  const [video, setVideo] = useState<any>(null);
  const [comment, setComment] = useState('');

  useEffect(() => { api.get(`/videos/${id}`).then(res => setVideo(res.data)).catch(() => {}); }, [id]);

  const like = () => { api.put(`/videos/${id}/like`).then(res => setVideo(v => ({ ...v, likes: res.data.likes || (v.likes || 0) + 1 }))).catch(() => {}); };
  const addComment = (e) => { e.preventDefault(); api.post(`/videos/${id}/comments`, { text: comment }).then(res => { setVideo(v => ({ ...v, comments: [...(v.comments || []), res.data] })); setComment(''); }).catch(() => toast.error('Failed')); };

  if (!video) return <div className="flex justify-center py-20"><div className="animate-spin w-8 h-8 border-4 border-red-500 border-t-transparent rounded-full" /></div>;

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="aspect-video bg-black rounded-2xl overflow-hidden mb-6">
        {video.url ? <video src={video.url} controls className="w-full h-full" /> : <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center text-white text-lg">Video Player</div>}
      </div>
      <h1 className="text-2xl font-bold text-gray-900">{video.title}</h1>
      <div className="flex items-center justify-between mt-4 pb-4 border-b border-gray-100">
        <div className="flex items-center gap-4">
          <Link to={`/channel/${video.channel?._id || video.user?._id}`} className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center text-red-600 font-bold">{(video.channel?.name || video.user?.name || 'C')[0]}</div>
            <div>
              <p className="font-medium text-gray-900">{video.channel?.name || video.user?.name}</p>
              <p className="text-xs text-gray-500">{video.channel?.subscribers || 0} subscribers</p>
            </div>
          </Link>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={like} className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-full text-sm font-medium transition-colors"><FiThumbsUp />{video.likes?.length || video.likes || 0}</button>
          <button className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-full text-sm font-medium transition-colors"><FiShare2 />Share</button>
        </div>
      </div>
      <div className="bg-gray-50 rounded-xl p-4 mt-4">
        <p className="text-sm text-gray-500 flex items-center gap-2 mb-2"><FiEye size={14} />{video.views || 0} views</p>
        <p className="text-gray-700 text-sm">{video.description}</p>
      </div>
      <div className="mt-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Comments ({video.comments?.length || 0})</h2>
        <form onSubmit={addComment} className="flex gap-3 mb-6">
          <input value={comment} onChange={e => setComment(e.target.value)} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500" placeholder="Add a comment..." />
          <button type="submit" className="bg-red-500 hover:bg-red-600 text-white px-5 py-2.5 rounded-xl font-medium transition-colors">Post</button>
        </form>
        <div className="space-y-4">
          {(video.comments || []).map((c, i) => (
            <div key={i} className="flex gap-3">
              <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-xs font-bold text-gray-600">{(c.user?.name || 'U')[0]}</div>
              <div><p className="text-sm font-medium text-gray-900">{c.user?.name || 'User'}</p><p className="text-sm text-gray-600">{c.text || c.content}</p></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Watch;

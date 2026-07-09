import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { FiLogOut } from 'react-icons/fi';
import { logout } from '../store/slices/authSlice';

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state: any) => state.auth);

  const handleLogout = () => { dispatch(logout()); navigate('/login'); };

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <Link to="/" className="text-xl font-bold text-red-600">StreamVault</Link>
        <nav className="flex items-center gap-6">
            <Link to="/" className="text-gray-600 hover:text-red-600 font-medium transition-colors">Home</Link>
            <Link to="/upload" className="text-gray-600 hover:text-red-600 font-medium transition-colors">Upload</Link>
            <Link to="/history" className="text-gray-600 hover:text-red-600 font-medium transition-colors">History</Link>
            <Link to="/playlists" className="text-gray-600 hover:text-red-600 font-medium transition-colors">Playlists</Link>
          <span className="text-sm text-gray-500">{user?.name}</span>
          <button onClick={handleLogout} className="text-gray-400 hover:text-red-500 transition-colors"><FiLogOut size={18} /></button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
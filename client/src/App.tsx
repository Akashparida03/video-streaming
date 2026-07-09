import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Toaster } from 'react-hot-toast';
import Header from './components/Header';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import Watch from './pages/Watch';
import Upload from './pages/Upload';
import Channel from './pages/Channel';
import History from './pages/History';
import Playlists from './pages/Playlists';

const PrivateRoute = ({ children }: any) => {
  const { token } = useSelector((state: any) => state.auth);
  return token ? children : <Navigate to="/login" />;
};

const Layout = ({ children }: any) => <><Header />{children}</>;

const App = () => {
  const { token } = useSelector((state: any) => state.auth);
  return (
    <>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/login" element={!token ? <Login /> : <Navigate to="/" />} />
        <Route path="/register" element={!token ? <Register /> : <Navigate to="/" />} />
        <Route path="/" element={<PrivateRoute><Layout><Home /></Layout></PrivateRoute>} />
        <Route path="/watch/:id" element={<PrivateRoute><Layout><Watch /></Layout></PrivateRoute>} />
        <Route path="/upload" element={<PrivateRoute><Layout><Upload /></Layout></PrivateRoute>} />
        <Route path="/channel/:id" element={<PrivateRoute><Layout><Channel /></Layout></PrivateRoute>} />
        <Route path="/history" element={<PrivateRoute><Layout><History /></Layout></PrivateRoute>} />
        <Route path="/playlists" element={<PrivateRoute><Layout><Playlists /></Layout></PrivateRoute>} />
      </Routes>
    </>
  );
};

export default App;

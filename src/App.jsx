import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Feed     from './pages/Feed';
import Discover from './pages/Discover';
import Messages from './pages/Messages';
import Profile  from './pages/Profile';
import './global.css';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/"            element={<Feed />} />
        <Route path="/discover"    element={<Discover />} />
        <Route path="/messages"    element={<Messages />} />
        <Route path="/profile/:id" element={<Profile />} />
        <Route path="/dog/:id"     element={<Profile />} />
      </Routes>
    </BrowserRouter>
  );
}
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Layout } from './components/layout/Layout';
import { Home } from './pages/Home';
import { Search } from './pages/Search';
import { Saved } from './pages/Saved';
import { Profile } from './pages/Profile';
import { PGDetail } from './pages/PGDetail';
import { Dashboard } from './pages/Dashboard';
import { Landing } from './pages/Landing';
import { Bookings } from './pages/Bookings';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route element={<Layout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/saved" element={<Saved />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/bookings" element={<Bookings />} />
          <Route path="/pg/:id" element={<PGDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

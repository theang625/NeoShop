import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './Layout';
import Login from '../pages/Login';
import Signup from '../pages/Signup';
import Bodypage from '../usersInterface/Bodypage';
import Shop from '../usersInterface/Shop';
import About from '../pages/About';
import AdminDashboard from '../admin/AdminDashboard';
import ProtectedAdminRoute from './ProtectedRoute';

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Main pages with Navbar + Footer */}
        <Route element={<Layout />}>
          <Route path="/" element={<Bodypage />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/about" element={<About />} />
        </Route>

        {/* Protected Admin Dashboard */}
        <Route
          path="/admin"
          element={
            <ProtectedAdminRoute>
              <AdminDashboard />
            </ProtectedAdminRoute>
          }
        />

        {/* Auth pages — no Navbar/Footer */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </BrowserRouter>
  );
}

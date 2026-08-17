import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './Layout';
import Login from '../pages/Login';
import Signup from '../pages/Signup';
import Bodypage from '../usersInterface/Bodypage';
import Shop from '../usersInterface/Shop';

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Pages with Navbar + Footer */}
        <Route element={<Layout />}>
          <Route path="/" element={<Bodypage />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Route>

        {/* Auth pages — no Navbar/Footer */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </BrowserRouter>
  );
}

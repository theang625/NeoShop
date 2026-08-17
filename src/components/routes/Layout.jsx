import { Outlet } from 'react-router-dom';
import Navbar from '../usersInterface/Navbar';
import Footer from '../usersInterface/Footer';

export default function Layout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}

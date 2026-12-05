import { Outlet } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import QuickExit from '../components/common/QuickExit';

export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      {/* Floating discreet quick-exit for survivor-facing pages */}
      <div className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
        <QuickExit />
      </div>
    </div>
  );
}

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { AuthProvider } from './context/AuthContext';
import MainLayout from './layouts/MainLayout';
import AdminLayout from './layouts/AdminLayout';

import CalendarHome from './pages/public/CalendarHome';
import Home from './pages/public/Home';
import About from './pages/public/About';
import Services from './pages/public/Services';
import Report from './pages/public/Report';
import AIAssistant from './pages/public/AIAssistant';
import ProviderDirectory from './pages/public/ProviderDirectory';
import ServiceMapPage from './pages/public/ServiceMapPage';
import TrackRequest from './pages/public/TrackRequest';
import FindHelp from './pages/public/FindHelp';
import Contact from './pages/public/Contact';
import Privacy from './pages/public/Privacy';
import Enter from './pages/public/Enter';
import Register from './pages/public/Register';
import SurvivorGate from './components/common/SurvivorGate';

import Login from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import Reports from './pages/admin/Reports';
import ReportDetails from './pages/admin/ReportDetails';
import Providers from './pages/admin/Providers';
import Referrals from './pages/admin/Referrals';
import Analytics from './pages/admin/Analytics';
import Users from './pages/admin/Users';
import Settings from './pages/admin/Settings';

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Discreet calendar landing */}
            <Route path="/calendar" element={<CalendarHome />} />

            {/* Discreet access gate + registration (public, unbranded) */}
            <Route path="/enter" element={<Enter />} />
            <Route path="/register" element={<Register />} />

            {/* Public survivor experience — PIN-gated */}
            <Route
              element={
                <SurvivorGate>
                  <MainLayout />
                </SurvivorGate>
              }
            >
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/report" element={<Report />} />
              <Route path="/assistant" element={<AIAssistant />} />
              <Route path="/directory" element={<ProviderDirectory />} />
              <Route path="/map" element={<ServiceMapPage />} />
              <Route path="/track" element={<TrackRequest />} />
              <Route path="/find-help" element={<FindHelp />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/privacy" element={<Privacy />} />
            </Route>

            {/* Admin authentication (outside guarded layout) */}
            <Route path="/admin/login" element={<Login />} />

            {/* Secure admin experience */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="reports" element={<Reports />} />
              <Route path="reports/:ref" element={<ReportDetails />} />
              <Route path="providers" element={<Providers />} />
              <Route path="referrals" element={<Referrals />} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="users" element={<Users />} />
              <Route path="settings" element={<Settings />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </LanguageProvider>
  );
}

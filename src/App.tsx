import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import PendingValidation from './pages/auth/PendingValidation';
import Home from './pages/dashboard/Home';
import Documents from './pages/dashboard/Documents';
import TrainSolo from './pages/dashboard/TrainSolo';
import TrainGroup from './pages/dashboard/TrainGroup';
import Stats from './pages/dashboard/Stats';
import Rules from './pages/dashboard/Rules';
import Guide from './pages/dashboard/Guide';
import Admin from './pages/dashboard/Admin';
import { LogOut, Trophy, Menu, X, User, Library, ShieldCheck, Settings, Users, BarChart3, FileText, HelpCircle } from 'lucide-react';
import { auth } from './lib/firebase';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, profile, loading } = useAuth();
  const location = useLocation();

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-royal-blue text-white">
      <div className="flex flex-col items-center gap-4">
        <Trophy className="animate-bounce text-accent-orange" size={48} />
        <p className="text-xs font-bold tracking-[0.3em] uppercase opacity-50">Chargement de l'arène...</p>
      </div>
    </div>
  );

  if (!user) return <Navigate to="/login" />;
  
  if (profile?.status === 'PENDING' && location.pathname !== '/pending-validation') {
    return <Navigate to="/pending-validation" />;
  }

  return <>{children}</>;
};

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { profile, isAdmin } = useAuth();

  const handleLogout = () => auth.signOut();

  return (
    <div className="min-h-screen flex bg-royal-blue">
      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden" 
          onClick={() => setSidebarOpen(false)} 
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 w-64 bg-black/20 border-r border-white/10 z-50 transform transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="h-full flex flex-col p-6">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-accent-orange rounded flex items-center justify-center shadow-lg">
              <Trophy size={22} className="text-white" />
            </div>
            <div>
              <h2 className="font-black tracking-tighter text-lg leading-none text-white">ARENA</h2>
              <p className="text-[9px] font-bold opacity-40 tracking-widest uppercase text-white">Challengers</p>
            </div>
          </div>

          <nav className="flex-1 space-y-1">
            <SidebarLink to="/" icon={User} label="Accueil" onClick={() => setSidebarOpen(false)} />
            <SidebarLink to="/documents" icon={Library} label="Documents" onClick={() => setSidebarOpen(false)} />
            <SidebarLink to="/train-solo" icon={Trophy} label="Solo" onClick={() => setSidebarOpen(false)} />
            <SidebarLink to="/train-group" icon={Users} label="Collectif" onClick={() => setSidebarOpen(false)} />
            <SidebarLink to="/stats" icon={BarChart3} label="Analytiques" onClick={() => setSidebarOpen(false)} />
            <SidebarLink to="/rules" icon={FileText} label="Règlements" onClick={() => setSidebarOpen(false)} />
            <SidebarLink to="/guide" icon={HelpCircle} label="Guide" onClick={() => setSidebarOpen(false)} />
            {isAdmin && <SidebarLink to="/admin" icon={ShieldCheck} label="Admin" onClick={() => setSidebarOpen(false)} />}
          </nav>

          <div className="mt-auto pt-6 border-t border-white/10">
            <div className="flex items-center gap-3 mb-6 p-2 rounded-lg bg-white/5 text-white">
              <div className="w-8 h-8 rounded-full bg-accent-orange flex items-center justify-center text-[10px] font-bold">
                {profile?.firstName[0]}{profile?.lastName[0]}
              </div>
              <div className="truncate">
                <div className="text-xs font-bold truncate">{profile?.firstName}</div>
                <div className="text-[9px] opacity-40 uppercase truncate">{profile?.role}</div>
              </div>
            </div>
            <button 
              onClick={handleLogout}
              className="w-full flex items-center gap-3 p-3 text-xs font-bold uppercase tracking-widest opacity-60 hover:opacity-100 hover:text-red-400 transition-all text-white"
            >
              <LogOut size={16} />
              Déconnexion
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 h-screen overflow-y-auto">
        <header className="sticky top-0 z-30 lg:hidden bg-royal-blue/80 backdrop-blur-md p-4 flex items-center justify-between border-b border-white/10 text-white">
          <button onClick={() => setSidebarOpen(true)}>
            <Menu size={24} />
          </button>
          <Trophy size={24} className="text-accent-orange" />
          <div className="w-8" />
        </header>

        <div className="max-w-6xl mx-auto p-6 md:p-10 text-soft-white">
          {children}
        </div>
      </main>
    </div>
  );
};

const SidebarLink = ({ to, icon: Icon, label, onClick }: { to: string, icon: any, label: string, onClick: () => void }) => (
  <Link 
    to={to} 
    className="flex items-center gap-3 p-3 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-white/5 transition-all opacity-70 hover:opacity-100 text-white" 
    onClick={onClick}
  >
    <Icon size={18} />
    {label}
  </Link>
);

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/pending-validation" element={<ProtectedRoute><PendingValidation /></ProtectedRoute>} />
          
          <Route path="/" element={<ProtectedRoute><DashboardLayout><Home /></DashboardLayout></ProtectedRoute>} />
          <Route path="/documents" element={<ProtectedRoute><DashboardLayout><Documents /></DashboardLayout></ProtectedRoute>} />
          <Route path="/train-solo" element={<ProtectedRoute><DashboardLayout><TrainSolo /></DashboardLayout></ProtectedRoute>} />
          <Route path="/train-group" element={<ProtectedRoute><DashboardLayout><TrainGroup /></DashboardLayout></ProtectedRoute>} />
          <Route path="/stats" element={<ProtectedRoute><DashboardLayout><Stats /></DashboardLayout></ProtectedRoute>} />
          <Route path="/rules" element={<ProtectedRoute><DashboardLayout><Rules /></DashboardLayout></ProtectedRoute>} />
          <Route path="/guide" element={<ProtectedRoute><DashboardLayout><Guide /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute><DashboardLayout><Admin /></DashboardLayout></ProtectedRoute>} />

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

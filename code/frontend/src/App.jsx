import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Collections from './pages/Collections';
import Resources from './pages/Resources';
import Rules from './pages/Rules';
import StudentDashboard from './pages/StudentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Toast from './components/Toast';
import { useLibraryStore } from './store/useLibraryStore';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [studentId, setStudentId] = useState(null);
  const [openingTwin, setOpeningTwin] = useState(false);
  const [toast, setToast] = useState(null);
  
  const offline = useLibraryStore(state => state.connection === "offline");
  const sweepExpiredBreaks = useLibraryStore((state) => state.actions.sync);
  
  // Sweep job: runs every 10s to simulate server cron
  useEffect(() => {
    const sweep = () => sweepExpiredBreaks().catch(() => useLibraryStore.setState({connection:'offline'}));
    sweep(); const id = setInterval(sweep, 2000);
    const handleVis = () => document.visibilityState === 'visible' && sweep();
    document.addEventListener('visibilitychange', handleVis);
    return () => { clearInterval(id); document.removeEventListener('visibilitychange', handleVis); };
  }, [sweepExpiredBreaks]);

  // Auth restore
  useEffect(() => {
    const currentUser = localStorage.getItem('libraryos_current_user');
    if (currentUser) {
      if (currentUser === 'ADMIN') {
        setCurrentView('admin');
      } else {
        setStudentId(currentUser);
        setCurrentView('student');
      }
    }
  }, []);

  const showToast = useCallback((message, type = 'info') => {
    setToast({ id: Date.now(), message, type });
  }, []);

  const handleLogin = (id) => {
    if (id === 'ADMIN') {
      setCurrentView('admin');
      localStorage.setItem('libraryos_current_user', 'ADMIN');
      showToast('Logged in as Administrator');
    } else {
      setStudentId(id);
      setCurrentView('student');
      localStorage.setItem('libraryos_current_user', id);
      showToast(`Welcome, ${id}`);
    }
    window.scrollTo(0, 0);
  };

  const handleLogout = () => {
    setStudentId(null);
    setCurrentView('home');
    localStorage.removeItem('libraryos_current_user');
    showToast('Logged out successfully');
    window.scrollTo(0, 0);
  };

  const navigate = (view) => {
    setCurrentView(view);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-[#F9F9F9] text-zinc-900 font-sans selection:bg-[#780000]/20">
            {currentView !== 'student' && (
        <Navbar 
          currentView={currentView}
          studentId={studentId} 
          isAdmin={currentView === 'admin'} 
          onLogout={handleLogout}
          navigate={navigate}
        />
      )}
      
      {currentView === 'home' && <Home onOpenTwin={(floor = 1, seatId = null) => {
        useLibraryStore.getState().actions.setActiveFloor(floor);
        useLibraryStore.getState().actions.selectSeat(seatId);
        useLibraryStore.getState().actions.setView('3d');
        setOpeningTwin(floor === 1 && !seatId && !localStorage.getItem("library-entered") && !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
        localStorage.setItem('library-entered','1');
        handleLogin(studentId || 'TIET101');
      }} onLogin={handleLogin} navigate={navigate} showToast={showToast} />}
      {currentView === 'about' && <About navigate={navigate} />}
      {currentView === 'services' && <Services navigate={navigate} showToast={showToast} />}
      {currentView === 'collections' && <Collections navigate={navigate} showToast={showToast} />}
      {currentView === 'resources' && <Resources navigate={navigate} showToast={showToast} />}
      {currentView === 'rules' && <Rules navigate={navigate} />}
      
      {offline && currentView !== 'home' && <div role='status' className='connection-notice'>Booking server offline. Seat availability may be out of date.</div>}
      {currentView === 'student' && (
        <StudentDashboard entrance={openingTwin} consumeEntrance={setOpeningTwin} 
          studentId={studentId} 
          showToast={showToast}
          navigate={navigate}
        />
      )}
      {currentView === 'admin' && (
        <AdminDashboard 
          navigate={navigate}
        />
      )}
      
      {/* (Footer omitted for brevity as it's standard, but keeping core structure) */}
      
      {toast && <Toast key={toast.id} message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}

export default App;






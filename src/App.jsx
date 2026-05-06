import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  CalendarDays, 
  Users, 
  Scissors, 
  Settings, 
  LogOut,
  Bell,
  Menu,
  X
} from 'lucide-react';
import Dashboard from './pages/Dashboard';
import './index.css';

// Simple dummy components for unbuilt routes
const Placeholder = ({ title }) => (
  <div className="card animate-fade-in" style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <div style={{ textAlign: 'center' }}>
      <h2 style={{ fontSize: '2rem', color: 'var(--rose-dark)' }}>{title}</h2>
      <p style={{ color: 'var(--muted)', marginTop: '8px' }}>Em breve...</p>
    </div>
  </div>
);

const SidebarItem = ({ icon: Icon, label, path, active, onClick }) => (
  <Link 
    to={path} 
    onClick={onClick}
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '12px 20px',
      borderRadius: '12px',
      background: active ? 'var(--rose)' : 'transparent',
      color: active ? 'var(--rose-deep)' : 'var(--text)',
      fontWeight: active ? '500' : '400',
      transition: 'all 0.2s',
      marginBottom: '8px',
      opacity: active ? 1 : 0.7
    }}
  >
    <Icon size={20} color={active ? 'var(--rose-deep)' : 'var(--muted)'} />
    <span>{label}</span>
  </Link>
);

const Sidebar = ({ isMobileOpen, closeMobile }) => {
  const location = useLocation();
  
  const menuItems = [
    { icon: LayoutDashboard, label: 'Painel', path: '/' },
    { icon: CalendarDays, label: 'Agenda', path: '/agenda' },
    { icon: Users, label: 'Clientes', path: '/clientes' },
    { icon: Scissors, label: 'Serviços', path: '/servicos' },
    { icon: Settings, label: 'Configurações', path: '/config' },
  ];

  return (
    <>
      {/* Overlay for mobile */}
      {isMobileOpen && (
        <div 
          onClick={closeMobile}
          style={{
            position: 'fixed', inset: 0, background: 'rgba(30, 15, 22, 0.4)', zIndex: 40,
            backdropFilter: 'blur(4px)'
          }}
        />
      )}
      
      <aside 
        className="glass-panel"
        style={{
          width: '280px',
          height: 'calc(100vh - 40px)',
          margin: '20px 0 20px 20px',
          display: 'flex',
          flexDirection: 'column',
          padding: '24px 16px',
          position: window.innerWidth <= 768 ? 'fixed' : 'relative',
          left: isMobileOpen || window.innerWidth > 768 ? '0' : '-300px',
          zIndex: 50,
          transition: 'left 0.3s ease',
          backgroundColor: '#ffffff'
        }}
      >
        <div style={{ padding: '0 12px 32px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ fontFamily: '"Great Vibes", cursive', fontSize: '32px', color: 'var(--rose-deep)', margin: 0 }}>
            Alice <span style={{ color: 'var(--gold)' }}>Hair</span>
          </h1>
          {window.innerWidth <= 768 && (
            <button onClick={closeMobile}><X size={24} color="var(--text)"/></button>
          )}
        </div>

        <nav style={{ flex: 1 }}>
          {menuItems.map(item => (
            <SidebarItem 
              key={item.path}
              icon={item.icon}
              label={item.label}
              path={item.path}
              active={location.pathname === item.path}
              onClick={() => { if(window.innerWidth <= 768) closeMobile() }}
            />
          ))}
        </nav>

        <div style={{ marginTop: 'auto', paddingTop: '20px', borderTop: '1px solid var(--border)' }}>
          <SidebarItem icon={LogOut} label="Sair" path="/sair" active={false} />
        </div>
      </aside>
    </>
  );
};

const Header = ({ openMobile }) => {
  return (
    <header style={{ 
      display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
      paddingBottom: '24px', borderBottom: '1px solid var(--border)',
      marginBottom: '24px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button 
          onClick={openMobile}
          style={{ display: window.innerWidth > 768 ? 'none' : 'block' }}
        >
          <Menu size={24} color="var(--text)" />
        </button>
        <div>
          <h2 style={{ fontSize: '24px', margin: 0 }}>Bom dia, Alice! ✨</h2>
          <p style={{ color: 'var(--muted)', fontSize: '14px', margin: 0 }}>Aqui está o resumo do seu salão hoje.</p>
        </div>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <button style={{ position: 'relative' }}>
          <Bell size={22} color="var(--text)" />
          <span style={{ 
            position: 'absolute', top: '-2px', right: '-2px', 
            width: '8px', height: '8px', borderRadius: '50%', background: 'var(--rose-dark)' 
          }}></span>
        </button>
        <div style={{ 
          width: '40px', height: '40px', borderRadius: '50%', 
          background: 'var(--gold-pale)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--gold-dark)', fontWeight: '600', fontSize: '14px',
          border: '1px solid var(--gold-light)'
        }}>
          AL
        </div>
      </div>
    </header>
  );
};

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <Router>
      <div className="app-container">
        <Sidebar isMobileOpen={mobileOpen} closeMobile={() => setMobileOpen(false)} />
        
        <main className="main-content animate-fade-in">
          <Header openMobile={() => setMobileOpen(true)} />
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/agenda" element={<Placeholder title="Agenda" />} />
              <Route path="/clientes" element={<Placeholder title="Clientes" />} />
              <Route path="/servicos" element={<Placeholder title="Serviços" />} />
              <Route path="/config" element={<Placeholder title="Configurações" />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}

export default App;

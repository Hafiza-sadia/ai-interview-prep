import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation, Link } from 'react-router-dom';
import { useAuth } from '../features/auth/hooks/useAuth';
import { 
  LayoutDashboard, History, PlusCircle, LogOut, 
  User as UserIcon, Menu, X
} from 'lucide-react';

const navItems = [
  { to: '/home', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/generate', icon: PlusCircle, label: 'New Analysis' },
  { to: '/history', icon: History, label: 'My Reports' },
  { to: '/profile', icon: UserIcon, label: 'Profile' },
];

const SidebarLink = ({ to, icon: Icon, label, active, onClick }) => (
  <Link to={to} style={{ textDecoration: 'none' }} onClick={onClick}>
    <motion.div
      whileHover={{ x: 4 }}
      whileTap={{ scale: 0.97 }}
      style={{
        display: 'flex',
        alignItems: 'center',
        padding: '11px 16px',
        borderRadius: '12px',
        color: active ? '#fff' : '#64748b',
        backgroundColor: active ? 'rgba(99, 102, 241, 0.12)' : 'transparent',
        marginBottom: '4px',
        transition: 'all 0.2s',
        fontWeight: active ? '600' : '400',
        fontSize: '0.95rem',
        position: 'relative'
      }}
    >
      {active && (
        <motion.div
          layoutId="activeIndicator"
          style={{
            position: 'absolute',
            left: 0,
            top: '50%',
            transform: 'translateY(-50%)',
            width: '3px',
            height: '20px',
            borderRadius: '0 3px 3px 0',
            background: 'linear-gradient(to bottom, #6366f1, #a855f7)'
          }}
        />
      )}
      <Icon size={19} style={{ marginRight: '12px', color: active ? '#6366f1' : '#64748b' }} />
      <span>{label}</span>
    </motion.div>
  </Link>
);

export default function AppLayout({ children }) {
  const { user, handleLogout } = useAuth();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isAuthPage = ['/login', '/register', '/'].includes(location.pathname);
  if (isAuthPage) return children;

  const sidebarContent = (
    <>
      <div style={{ marginBottom: '36px', paddingLeft: '8px' }}>
        <h1 style={{ 
          fontSize: '1.35rem', 
          fontWeight: '800', 
          background: 'linear-gradient(135deg, #6366f1, #a855f7)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          letterSpacing: '-0.5px',
          margin: 0
        }}>
          INTERVIEW AI
        </h1>
        <p style={{ fontSize: '0.7rem', color: '#475569', marginTop: '4px', paddingLeft: '1px' }}>AI-Powered Prep</p>
      </div>

      <nav style={{ flex: 1 }}>
        <p style={{ fontSize: '0.7rem', color: '#475569', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: '600', padding: '0 16px', marginBottom: '12px' }}>
          Navigation
        </p>
        {navItems.map(item => (
          <SidebarLink 
            key={item.to}
            {...item} 
            active={location.pathname === item.to}
            onClick={() => setMobileOpen(false)}
          />
        ))}
      </nav>

      <div style={{ 
        padding: '16px', 
        backgroundColor: 'rgba(255, 255, 255, 0.02)', 
        borderRadius: '16px',
        border: '1px solid rgba(255, 255, 255, 0.04)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '14px' }}>
          <div style={{ 
            width: '36px', height: '36px', borderRadius: '10px', 
            background: 'linear-gradient(135deg, #6366f1, #a855f7)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            marginRight: '12px', flexShrink: 0,
            fontSize: '0.9rem', fontWeight: '700', color: 'white'
          }}>
            {user?.name ? user.name.charAt(0).toUpperCase() : '?'}
          </div>
          <div style={{ overflow: 'hidden', flex: 1 }}>
            <p style={{ margin: 0, fontSize: '0.88rem', fontWeight: '600', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {user?.name || 'Loading...'}
            </p>
            <p style={{ margin: 0, fontSize: '0.72rem', color: '#475569', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {user?.email}
            </p>
          </div>
        </div>
        <motion.button 
          whileHover={{ backgroundColor: 'rgba(239, 68, 68, 0.15)' }}
          whileTap={{ scale: 0.97 }}
          onClick={handleLogout}
          style={{
            width: '100%', padding: '9px',
            backgroundColor: 'rgba(239, 68, 68, 0.08)',
            color: '#ef4444', border: 'none', borderRadius: '8px',
            cursor: 'pointer', display: 'flex', alignItems: 'center',
            justifyContent: 'center', fontSize: '0.82rem', fontWeight: '600',
            fontFamily: "'Inter', sans-serif"
          }}
        >
          <LogOut size={15} style={{ marginRight: '8px' }} />
          Sign Out
        </motion.button>
      </div>
    </>
  );

  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      backgroundColor: '#05070a',
      color: '#fff',
      fontFamily: "'Inter', sans-serif"
    }}>
      {/* Desktop Sidebar */}
      <motion.aside 
        initial={{ x: -260 }}
        animate={{ x: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        style={{
          width: '260px',
          borderRight: '1px solid rgba(255, 255, 255, 0.04)',
          padding: '24px 16px',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: 'rgba(8, 11, 16, 0.6)',
          backdropFilter: 'blur(16px)',
          position: 'fixed',
          height: '100vh',
          zIndex: 100,
          overflowY: 'auto'
        }}
        className="desktop-sidebar"
      >
        {sidebarContent}
      </motion.aside>

      {/* Mobile Hamburger */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="mobile-menu-btn"
        style={{
          position: 'fixed', top: '16px', left: '16px', zIndex: 200,
          backgroundColor: 'rgba(15, 23, 42, 0.9)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '10px', padding: '10px',
          color: '#fff', cursor: 'pointer', display: 'none'
        }}
      >
        {mobileOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              style={{
                position: 'fixed', inset: 0, zIndex: 150,
                backgroundColor: 'rgba(0,0,0,0.6)', display: 'none'
              }}
              className="mobile-overlay"
            />
            <motion.aside 
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              style={{
                width: '260px', padding: '24px 16px',
                display: 'none', flexDirection: 'column',
                backgroundColor: '#080b10', position: 'fixed',
                height: '100vh', zIndex: 160, overflowY: 'auto'
              }}
              className="mobile-sidebar"
            >
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main style={{ 
        flex: 1, 
        marginLeft: '260px',
        minHeight: '100vh'
      }}
      className="main-content"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            style={{ padding: '36px 40px' }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Responsive CSS */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-sidebar { display: none !important; }
          .mobile-menu-btn { display: block !important; }
          .mobile-overlay { display: block !important; }
          .mobile-sidebar { display: flex !important; }
          .main-content { margin-left: 0 !important; }
          .main-content > div { padding: 24px 20px !important; padding-top: 70px !important; }
        }
      `}</style>
    </div>
  );
}

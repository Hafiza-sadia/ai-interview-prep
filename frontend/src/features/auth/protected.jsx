import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';

// 🔒 PROTECTED ROUTE: Agar user login nahi hai, toh login page par bhej dega
export const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div style={{ 
        height: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        backgroundColor: '#05070a',
        color: '#6366f1'
      }}>
        <div className="loader">Loading...</div>
      </div>
    );
  }

  if (!user) return <Navigate to="/login" replace />;

  return children ? children : <Outlet />;
};

// 🔓 PUBLIC ROUTE: Agar user pehle se logged in hai, toh use dobara login/register page par nahi aane dega
export const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return null;

  if (user) return <Navigate to="/home" replace />;

  return children ? children : <Outlet />;
};

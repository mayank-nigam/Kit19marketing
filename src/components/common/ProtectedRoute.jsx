import { Navigate, useLocation } from 'react-router-dom';

export default function ProtectedRoute({ children }) {
  const location = useLocation();
  const token = localStorage.getItem('kit_token') || localStorage.getItem('kit_sso_token') || localStorage.getItem('Token');
  const userId = localStorage.getItem('kit_userId') || localStorage.getItem('userId');

  const isAuthenticated = !!(token && userId);

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}

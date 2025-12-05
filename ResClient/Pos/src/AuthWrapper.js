import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const AuthWrapper = ({ children, isAuthenticated }) => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // If authenticated and the user is on the login page, redirect to dashboard
    if (isAuthenticated && location.pathname === '/login') {
      navigate('/dashboard');
    }

    // If not authenticated and user is trying to access a protected route, redirect to login
    if (!isAuthenticated && location.pathname !== '/login') {
      navigate('/login');
    }
  }, [isAuthenticated, navigate, location]);

  return children;  // Return the wrapped content (either the app or login page)
};

export default AuthWrapper;

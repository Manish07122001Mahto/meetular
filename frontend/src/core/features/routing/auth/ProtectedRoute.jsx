import { useState, useEffect } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { checkSession } from '../../../../common/api/feature/auth/auth.service';

const ProtectedRoute = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(null);

  useEffect(() => {
    const verifySession = async () => {
      try {
        const res = await checkSession();
        setIsLoggedIn(res?.loggedIn);
      } catch (error) {
        console.error('Error checking session:', error);
        setIsLoggedIn(false);
      }
    };
    verifySession();
  }, []);

  if (isLoggedIn === null) {
    // TODO : Add loader or spinner here
    return <div></div>;
  }
  // If not logged in, redirect to sign-in page
  return isLoggedIn ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;

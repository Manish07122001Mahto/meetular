import { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { checkSession } from '../../../../common/api/feature/auth/auth.service';

const PublicRoute = () => {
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

  // If already logged in, redirect to home
  return isLoggedIn ? <Navigate to="/" replace /> : <Outlet />;
};

export default PublicRoute;

import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { ROUTES } from '@/constants/routes';

/** Login/Register should redirect away if the user is already authenticated. */
export function PublicOnly() {
  const { isAuthenticated, isInitializing } = useAuth();
  if (isInitializing) return null;
  if (isAuthenticated) return <Navigate to={ROUTES.home} replace />;
  return <Outlet />;
}

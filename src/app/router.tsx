import { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { RootLayout } from './RootLayout';
import { RouteSuspenseFallback } from './RouteSuspenseFallback';
import { RequireAuth } from '@/features/auth/components/RequireAuth';
import { PublicOnly } from '@/features/auth/components/PublicOnly';
import { ROUTES } from '@/constants/routes';

const HomeRoute = lazy(() => import('@/routes/HomeRoute'));
const ExploreRoute = lazy(() => import('@/routes/ExploreRoute'));
const GameDetailRoute = lazy(() => import('@/routes/GameDetailRoute'));
const LibraryRoute = lazy(() => import('@/routes/LibraryRoute'));
const LoginRoute = lazy(() => import('@/routes/LoginRoute'));
const RegisterRoute = lazy(() => import('@/routes/RegisterRoute'));
const ProfileRoute = lazy(() => import('@/routes/ProfileRoute'));
const NotFoundRoute = lazy(() => import('@/routes/NotFoundRoute'));

function withSuspense(Element: React.ComponentType) {
  return (
    <Suspense fallback={<RouteSuspenseFallback />}>
      <Element />
    </Suspense>
  );
}

// eslint-disable-next-line react-refresh/only-export-components -- `router` is config, not a component; co-locating it here (rather than a separate file) keeps the route table readable as one sitemap
export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: ROUTES.home, element: withSuspense(HomeRoute) },
      { path: ROUTES.explore, element: withSuspense(ExploreRoute) },
      { path: '/games/:id', element: withSuspense(GameDetailRoute) },
      {
        element: <PublicOnly />,
        children: [
          { path: ROUTES.login, element: withSuspense(LoginRoute) },
          { path: ROUTES.register, element: withSuspense(RegisterRoute) },
        ],
      },
      {
        element: <RequireAuth />,
        children: [
          { path: ROUTES.library, element: withSuspense(LibraryRoute) },
          { path: ROUTES.profile, element: withSuspense(ProfileRoute) },
        ],
      },
      { path: ROUTES.notFound, element: withSuspense(NotFoundRoute) },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}

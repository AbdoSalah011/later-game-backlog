export const ROUTES = {
  home: '/',
  explore: '/explore',
  gameDetail: (id: string | number = ':id') => `/games/${id}`,
  library: '/library',
  login: '/login',
  register: '/register',
  profile: '/profile',
  notFound: '*',
} as const;

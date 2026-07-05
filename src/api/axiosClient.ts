import axios, { AxiosError } from 'axios';
import type { ApiError } from '@/types/api';

/**
 * Base Axios instance for the RAWG API.
 * A single configured instance — never import raw `axios` in a service file.
 */
export const rawgClient = axios.create({
  baseURL: 'https://api.rawg.io/api',
  timeout: 10_000,
});

/** Request interceptor: attaches the RAWG API key to every outgoing request. */
rawgClient.interceptors.request.use((config) => {
  config.params = {
    ...config.params,
    key: import.meta.env.VITE_RAWG_API_KEY,
  };
  return config;
});

/**
 * Response interceptor: normalizes every failure into one shared ApiError
 * shape before it reaches a service, a component, or a React Query onError.
 */
rawgClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const apiError: ApiError = {
      status: error.response?.status ?? 0,
      message:
        (error.response?.data as { detail?: string } | undefined)?.detail ??
        error.message ??
        'Something went wrong while talking to the games service.',
      code: error.code,
    };
    return Promise.reject(apiError);
  },
);

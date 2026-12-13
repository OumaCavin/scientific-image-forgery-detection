import axios, { AxiosError } from 'axios';

const env = import.meta.env as unknown as Record<string, string | undefined>;

/**
 * The API base URL is injected at build time through VITE_API_URL.
 *
 * Production builds deliberately fall back to an empty string instead of the
 * localhost development address: a bundled `http://localhost:8000` silently
 * points every visitor at their own machine, which is far harder to diagnose
 * than an explicit "backend not configured" state.
 */
const configuredBaseUrl = (env.VITE_API_URL ?? '').trim();
const DEV_FALLBACK = 'http://localhost:8000/api/v1';

export const API_BASE_URL = configuredBaseUrl
  ? configuredBaseUrl.replace(/\/+$/, '')
  : env.DEV
    ? DEV_FALLBACK
    : '';

export const isApiConfigured = API_BASE_URL.length > 0;

export type ApiHealth = 'online' | 'offline' | 'unconfigured' | 'checking';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 500) {
      console.error('Server error:', error.response.data);
    } else if (error.response?.status === 429) {
      console.warn('Rate limit exceeded');
    }
    return Promise.reject(error);
  }
);

/**
 * Turns any transport or server failure into a message that is actionable for
 * someone using the deployed site.
 */
export function describeApiError(error: unknown): string {
  if (!isApiConfigured) {
    return 'The analysis backend is not configured for this deployment. Set VITE_API_URL to the API base URL and rebuild.';
  }

  const axiosError = error as AxiosError<{ detail?: string }>;
  const detail = axiosError?.response?.data?.detail;

  if (typeof detail === 'string' && detail.trim().length > 0) {
    return detail;
  }
  if (axiosError?.code === 'ECONNABORTED') {
    return 'The analysis service took too long to respond and the request timed out.';
  }
  if (!axiosError?.response) {
    return 'Could not reach the analysis backend. Check the connection and try again.';
  }
  if (axiosError.response.status === 404) {
    return 'The analysis endpoint was not found on the configured backend.';
  }
  if (axiosError.response.status === 429) {
    return 'Too many requests were sent to the analysis backend. Wait a moment and try again.';
  }
  if (axiosError.response.status >= 500) {
    return 'The analysis backend reported a server error. Please try again shortly.';
  }
  return `Request failed with status ${axiosError.response.status}.`;
}

/**
 * Pings the backend health route so the interface can report its own state
 * instead of failing silently on the first upload.
 */
export async function checkApiHealth(): Promise<ApiHealth> {
  if (!isApiConfigured) {
    return 'unconfigured';
  }

  const origin = API_BASE_URL.replace(/\/api\/v1$/, '');
  try {
    await axios.get(`${origin}/health`, { timeout: 8000 });
    return 'online';
  } catch {
    return 'offline';
  }
}

export default apiClient;

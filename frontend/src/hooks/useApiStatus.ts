import { useEffect, useState } from 'react';
import { checkApiHealth, type ApiHealth } from '../utils/apiClient';

/**
 * Polls the backend health endpoint so the interface can show a truthful
 * service status instead of failing at the moment of the first upload.
 */
export function useApiStatus(): ApiHealth {
  const [status, setStatus] = useState<ApiHealth>('checking');

  useEffect(() => {
    let active = true;

    const run = async () => {
      const result = await checkApiHealth();
      if (active) {
        setStatus(result);
      }
    };

    run();
    const timer = window.setInterval(run, 60000);

    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, []);

  return status;
}

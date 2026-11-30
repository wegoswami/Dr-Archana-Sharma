import { useEffect, useState } from 'react';
import { BackendStatusResponse, fetchBackendStatus } from '../services/api';

export function useBackendStatus() {
  const [status, setStatus] = useState<BackendStatusResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetchBackendStatus()
      .then((data) => {
        if (active) {
          setStatus(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err instanceof Error ? err.message : 'Status check failed');
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return { status, loading, error };
}

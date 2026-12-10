import { useEffect, useState } from 'react';
import { fetchLiveFxRates, getFallbackSnapshot, type FxRateSnapshot } from '../lib/fxRates';

export interface UseFxRatesResult {
  snapshot: FxRateSnapshot;
  isLoadingLive: boolean;
}

export function useFxRates(): UseFxRatesResult {
  const [snapshot, setSnapshot] = useState<FxRateSnapshot>(() => getFallbackSnapshot());
  const [isLoadingLive, setIsLoadingLive] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setIsLoadingLive(true);

    fetchLiveFxRates()
      .then((nextSnapshot) => {
        if (!cancelled) {
          setSnapshot(nextSnapshot);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoadingLive(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { snapshot, isLoadingLive };
}

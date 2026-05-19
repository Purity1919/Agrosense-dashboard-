import { useState, useEffect, useCallback, useRef } from 'react';

const AIO_USERNAME = import.meta.env.VITE_ADAFRUIT_IO_USERNAME;
const AIO_KEY = import.meta.env.VITE_ADAFRUIT_IO_KEY;
const AIO_FEED = import.meta.env.VITE_ADAFRUIT_IO_FEED || 'soil-moisture';

const BASE_URL = `https://io.adafruit.com/api/v2/${AIO_USERNAME}/feeds/${AIO_FEED}`;

/** True when real credentials are present */
const hasCredentials =
  AIO_USERNAME &&
  AIO_KEY &&
  AIO_USERNAME !== 'YOUR_USERNAME_HERE' &&
  AIO_KEY !== 'YOUR_ACTIVE_KEY_HERE';

/** Random moisture between 15–85 */
const randomMoisture = () => Math.floor(Math.random() * (85 - 15 + 1)) + 15;

/** Seed 20 simulated readings */
const generateInitialReadings = () =>
  Array.from({ length: 20 }, (_, i) => ({
    index: i + 1,
    moisture: randomMoisture(),
  }));

/**
 * Custom hook that either:
 *   • Polls Adafruit IO for real data (when credentials exist), or
 *   • Generates simulated random values (fallback).
 *
 * Returns { readings, latest, loading, error, isSimulated }
 */
export function useAdafruitFeed(intervalMs = 10_000) {
  const [readings, setReadings] = useState(
    hasCredentials ? [] : generateInitialReadings
  );
  const [loading, setLoading] = useState(hasCredentials);
  const [error, setError] = useState(null);
  const indexRef = useRef(hasCredentials ? 0 : 20);

  /* ── Live fetch (Adafruit IO) ── */
  const fetchLatest = useCallback(async () => {
    try {
      const res = await fetch(`${BASE_URL}/data?limit=1`, {
        headers: { 'X-AIO-Key': AIO_KEY },
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(`Adafruit IO ${res.status}: ${text}`);
      }

      const data = await res.json();
      if (!data || data.length === 0) {
        throw new Error('No data points found in feed');
      }

      const value = parseFloat(data[0].value);
      if (isNaN(value)) {
        throw new Error(`Invalid feed value: "${data[0].value}"`);
      }

      indexRef.current += 1;
      setReadings((prev) => {
        const next = [...prev, { index: indexRef.current, moisture: Math.round(value) }];
        return next.slice(-20).map((r, i) => ({ ...r, index: i + 1 }));
      });
      setError(null);
    } catch (err) {
      console.error('[useAdafruitFeed]', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  /* ── Simulated tick ── */
  const simulateTick = useCallback(() => {
    setReadings((prev) => {
      const next = prev.slice(-19);
      const reindexed = next.map((r, i) => ({ ...r, index: i + 1 }));
      reindexed.push({ index: 20, moisture: randomMoisture() });
      return reindexed;
    });
  }, []);

  useEffect(() => {
    if (hasCredentials) {
      fetchLatest();
      const id = setInterval(fetchLatest, intervalMs);
      return () => clearInterval(id);
    } else {
      // Simulated mode — already seeded, just tick every interval
      const id = setInterval(simulateTick, intervalMs);
      return () => clearInterval(id);
    }
  }, [fetchLatest, simulateTick, intervalMs]);

  const latest =
    readings.length > 0 ? readings[readings.length - 1].moisture : null;

  return {
    readings,
    latest,
    loading,
    error,
    isSimulated: !hasCredentials,
  };
}

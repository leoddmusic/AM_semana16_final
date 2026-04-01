import { useEffect, useState } from 'react';
import * as Location from 'expo-location';

export default function useLocationPermission() {
  const [status, setStatus] = useState<string>('verificando');
  const [granted, setGranted] = useState(false);

  const requestPermission = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    setStatus(status);
    setGranted(status === 'granted');
    return status === 'granted';
  };

  useEffect(() => {
    (async () => {
      const { status } = await Location.getForegroundPermissionsAsync();
      setStatus(status);
      setGranted(status === 'granted');
    })();
  }, []);

  return {
    status,
    granted,
    requestPermission,
  };
}

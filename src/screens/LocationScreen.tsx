import React, { useState } from 'react';
import { Alert, Button, StyleSheet, Text, View } from 'react-native';
import useLocationPermission from '../hooks/useLocationPermission';
import { getCurrentLocation } from '../services/locationService';

export default function LocationScreen() {
  const { status, granted, requestPermission } = useLocationPermission();
  const [location, setLocation] = useState<null | {
    latitude: number;
    longitude: number;
    timestamp: number;
  }>(null);

  const handleGetLocation = async () => {
    try {
      let hasPermission = granted;

      if (!hasPermission) {
        hasPermission = await requestPermission();
      }

      if (!hasPermission) {
        Alert.alert('Permiso requerido', 'No se concedió acceso a la ubicación');
        return;
      }

      const currentLocation = await getCurrentLocation();
      setLocation(currentLocation);
    } catch (error: any) {
      Alert.alert('Error', error.message || 'No se pudo obtener la ubicación');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Geolocalización</Text>
      <Text style={styles.info}>Estado del permiso: {status}</Text>

      <View style={styles.button}>
        <Button title="Obtener ubicación actual" onPress={handleGetLocation} />
      </View>

      {location && (
        <View style={styles.card}>
          <Text>Latitud: {location.latitude}</Text>
          <Text>Longitud: {location.longitude}</Text>
          <Text>Fecha: {new Date(location.timestamp).toLocaleString()}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  info: {
    textAlign: 'center',
    marginBottom: 20,
    color: '#555',
    fontSize: 16,
  },
  button: {
    marginBottom: 24,
  },
  card: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 16,
    gap: 8,
  },
});

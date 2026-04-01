import React from 'react';
import { Alert, Button, StyleSheet, Text, View } from 'react-native';
import { logoutRequest } from '../services/authService';

export default function HomeScreen({ navigation, onLogout }: any) {
  const handleLogout = async () => {
    await logoutRequest();
    onLogout();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Panel principal</Text>
      <Text style={styles.subtitle}>
        Proyecto final con JWT, CRUD y geolocalización
      </Text>

      <View style={styles.button}>
        <Button
          title="Ir al CRUD de items"
          onPress={() => navigation.navigate('Items')}
        />
      </View>

      <View style={styles.button}>
        <Button
          title="Ir a geolocalización"
          onPress={() => navigation.navigate('Location')}
        />
      </View>

      <View style={styles.button}>
        <Button
          title="Cerrar sesión"
          color="#b00020"
          onPress={() => {
            Alert.alert('Confirmación', '¿Desea cerrar sesión?', [
              { text: 'Cancelar', style: 'cancel' },
              { text: 'Sí', onPress: handleLogout },
            ]);
          }}
        />
      </View>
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
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    color: '#555',
    marginBottom: 30,
    fontSize: 16,
  },
  button: {
    marginBottom: 14,
  },
});

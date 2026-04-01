import React, { useState } from 'react';
import {
  Alert,
  Button,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { loginRequest } from '../services/authService';

export default function LoginScreen({ onLoginSuccess }: any) {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      Alert.alert('Aviso', 'Ingrese usuario y contraseña');
      return;
    }

    try {
      setLoading(true);
      await loginRequest(username.trim(), password.trim());
      onLoginSuccess();
    } catch (error: any) {
      Alert.alert('Error', error.message || 'No se pudo iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Proyecto Final - Semana 16</Text>
      <Text style={styles.subtitle}>Autenticación con JWT</Text>

      <TextInput
        style={styles.input}
        placeholder="Usuario"
        value={username}
        onChangeText={setUsername}
      />

      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <Button
        title={loading ? 'Ingresando...' : 'Iniciar sesión'}
        onPress={handleLogin}
        disabled={loading}
      />

      <Text style={styles.helper}>Usuario demo: admin</Text>
      <Text style={styles.helper}>Contraseña demo: admin123</Text>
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
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 24,
    textAlign: 'center',
    color: '#555',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 14,
  },
  helper: {
    marginTop: 12,
    textAlign: 'center',
    color: '#666',
  },
});

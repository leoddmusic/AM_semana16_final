import AsyncStorage from '@react-native-async-storage/async-storage';

const API_URL = 'http://localhost:3001';

export type LoginResponse = {
  access_token: string;
  user: {
    id: number;
    username: string;
  };
};

export const loginRequest = async (
  username: string,
  password: string
): Promise<LoginResponse> => {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'No se pudo iniciar sesión');
  }

  await AsyncStorage.setItem('token', data.access_token);
  await AsyncStorage.setItem('user', JSON.stringify(data.user));

  return data;
};

export const getToken = async (): Promise<string | null> => {
  return AsyncStorage.getItem('token');
};

export const logoutRequest = async (): Promise<void> => {
  await AsyncStorage.removeItem('token');
  await AsyncStorage.removeItem('user');
};

export const getCurrentUser = async () => {
  const rawUser = await AsyncStorage.getItem('user');
  return rawUser ? JSON.parse(rawUser) : null;
};

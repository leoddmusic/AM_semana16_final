import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import ItemsScreen from '../screens/ItemsScreen';
import LocationScreen from '../screens/LocationScreen';
import { getToken } from '../services/authService';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const checkSession = async () => {
    const token = await getToken();
    setIsAuthenticated(!!token);
    setIsLoading(false);
  };

  useEffect(() => {
    checkSession();
  }, []);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {!isAuthenticated ? (
          <Stack.Screen name="Login" options={{ title: 'Iniciar sesión' }}>
            {(props) => (
              <LoginScreen
                {...props}
                onLoginSuccess={() => {
                  setIsAuthenticated(true);
                }}
              />
            )}
          </Stack.Screen>
        ) : (
          <>
            <Stack.Screen name="Home">
              {(props) => (
                <HomeScreen
                  {...props}
                  onLogout={() => {
                    setIsAuthenticated(false);
                  }}
                />
              )}
            </Stack.Screen>
            <Stack.Screen
              name="Items"
              component={ItemsScreen}
              options={{ title: 'CRUD de items' }}
            />
            <Stack.Screen
              name="Location"
              component={LocationScreen}
              options={{ title: 'Geolocalización' }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

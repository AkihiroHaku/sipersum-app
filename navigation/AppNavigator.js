import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import SuratMasukScreen from '../screens/SuratMasukScreen';
import TambahSuratScreen from '../screens/TambahSuratScreen';

const Stack = createNativeStackNavigator();

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#F5F7FA',
    primary: '#2563EB',
  },
};

export default function AppNavigator() {
  return (
    <NavigationContainer theme={theme}>
      <Stack.Navigator
        screenOptions={{
          headerShadowVisible: false,
          headerStyle: { backgroundColor: '#F5F7FA' },
          headerTitleStyle: { color: '#111827', fontWeight: '700' },
          contentStyle: { backgroundColor: '#F5F7FA' },
        }}>
        <Stack.Screen
          name="SuratMasuk"
          component={SuratMasukScreen}
          options={{ title: 'Surat Masuk' }}
        />
        <Stack.Screen
          name="TambahSurat"
          component={TambahSuratScreen}
          options={({ route }) => ({
            title: route.params?.surat ? 'Edit Surat' : 'Tambah Surat',
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

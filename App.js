import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';

import RingkasanMatkulScreen from './src/screens/RingkasanMatkulScreen';
import DaftarPertemuanScreen from './src/screens/DaftarPertemuanScreen';
import JadwalMingguanScreen from './src/screens/JadwalMingguanScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: '#3B3F8C',
          tabBarInactiveTintColor: '#8A8F98',
          tabBarLabelStyle: { fontSize: 11 },
        }}
      >
        <Tab.Screen
          name="Ringkasan"
          component={RingkasanMatkulScreen}
          options={{ tabBarLabel: 'Ringkasan' }}
        />
        <Tab.Screen
          name="Pertemuan"
          component={DaftarPertemuanScreen}
          options={{ tabBarLabel: 'Pertemuan' }}
        />
        <Tab.Screen
          name="Jadwal"
          component={JadwalMingguanScreen}
          options={{ tabBarLabel: 'Jadwal Mingguan' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

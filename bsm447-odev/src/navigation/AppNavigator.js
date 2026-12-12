import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import ListScreen from '../screens/ListScreen';
import DetailScreen from '../screens/DetailScreen';
import SavedScreen from '../screens/SavedScreen';
import AboutScreen from '../screens/AboutScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Alt sekmeler: Liste, Kaydedilenler ve Hakkında (Görev #25 & #26)
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: '#0B0E14' },
        headerTintColor: '#FFE81F',
        headerTitleStyle: { fontWeight: 'bold' },
        headerTitleAlign: 'center',
        tabBarStyle: {
          backgroundColor: '#0B0E14',
          borderTopColor: '#1F2937',
        },
        tabBarActiveTintColor: '#FFE81F',
        tabBarInactiveTintColor: '#9CA3AF',
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'ListTab') {
            iconName = focused ? 'rocket' : 'rocket-outline';
          } else if (route.name === 'SavedTab') {
            iconName = focused ? 'bookmark' : 'bookmark-outline';
          } else if (route.name === 'AboutTab') {
            iconName = focused ? 'information-circle' : 'information-circle-outline';
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="ListTab"
        component={ListScreen}
        options={{ title: 'Yıldız Gemileri', tabBarLabel: 'Liste' }}
      />
      <Tab.Screen
        name="SavedTab"
        component={SavedScreen}
        options={{ title: 'Kaydedilenler', tabBarLabel: 'Kaydedilenler' }}
      />
      <Tab.Screen
        name="AboutTab"
        component={AboutScreen}
        options={{ title: 'Hakkında', tabBarLabel: 'Hakkında' }}
      />
    </Tab.Navigator>
  );
}

// Ana Stack: Alt sekmelerin üzerinde Detay ekranını açar
export default function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#0B0E14' },
        headerTintColor: '#FFE81F',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen
        name="HomeTabs"
        component={MainTabs}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Detay"
        component={DetailScreen}
        options={({ route }) => ({
          title: route.params?.starship?.name || 'Detay',
        })}
      />
    </Stack.Navigator>
  );
}
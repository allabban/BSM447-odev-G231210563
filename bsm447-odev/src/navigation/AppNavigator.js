import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';

import ListScreen from '../screens/ListScreen';
import DetailScreen from '../screens/DetailScreen';
import SavedScreen from '../screens/SavedScreen';
import AboutScreen from '../screens/AboutScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

// Alt sekmeler: Liste ve Kaydedilenler (Görev #26 uyumlu etiket/simge)
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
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
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="ListTab"
        component={ListScreen}
        options={{ tabBarLabel: 'Yıldız Gemileri' }}
      />
      <Tab.Screen
        name="SavedTab"
        component={SavedScreen}
        options={{ tabBarLabel: 'Kaydedilenler' }}
      />
    </Tab.Navigator>
  );
}

// Yan Menü (Drawer): Ana Sayfa (Sekmeler) ve Hakkında (Görev #25)
function DrawerNavigator() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#0B0E14' },
        headerTintColor: '#FFE81F',
        headerTitleStyle: { fontWeight: 'bold' },
        headerTitleAlign: 'center',
        drawerStyle: {
          backgroundColor: '#0B0E14',
        },
        drawerActiveTintColor: '#FFE81F',
        drawerInactiveTintColor: '#D1D5DB',
        drawerActiveBackgroundColor: '#161B26',
      }}
    >
      <Drawer.Screen
        name="HomeDrawer"
        component={MainTabs}
        options={{
          title: 'Star Wars Ansiklopedisi',
          drawerLabel: 'Yıldız Gemileri',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="rocket-outline" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="AboutDrawer"
        component={AboutScreen}
        options={{
          title: 'Hakkında',
          drawerLabel: 'Hakkında',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="information-circle-outline" size={size} color={color} />
          ),
        }}
      />
    </Drawer.Navigator>
  );
}

// Ana Stack: Drawer ve Alt Sekmelerin üzerinde Detay ekranını açar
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
        name="RootDrawer"
        component={DrawerNavigator}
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
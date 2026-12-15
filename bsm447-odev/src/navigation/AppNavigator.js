import React, { useState } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import ListScreen from '../screens/ListScreen';
import DetailScreen from '../screens/DetailScreen';
import SavedScreen from '../screens/SavedScreen';
import AboutScreen from '../screens/AboutScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function MainTabs({ navigation }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const goToTab = (tabName) => {
    setDrawerOpen(false);
    navigation.navigate('HomeTabs', { screen: tabName });
  };

  return (
    <>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerStyle: { backgroundColor: '#0B0E14' },
          headerTintColor: '#FFE81F',
          headerTitleStyle: { fontWeight: 'bold' },
          headerTitleAlign: 'center',
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => setDrawerOpen(true)}
              style={{ marginLeft: 16 }}
            >
              <Ionicons name="menu" size={26} color="#FFE81F" />
            </TouchableOpacity>
          ),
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

      <Modal
        visible={drawerOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setDrawerOpen(false)}
      >
        <View style={styles.overlay}>
          <SafeAreaView style={styles.drawer}>
            <View style={styles.drawerHeader}>
              <Ionicons name="planet" size={32} color="#FFE81F" />
              <Text style={styles.drawerTitle}>Star Wars Ansiklopedisi</Text>
              <Text style={styles.drawerSub}>K24 · Yıldız Gemileri</Text>
            </View>

            <TouchableOpacity
              style={styles.drawerItem}
              onPress={() => goToTab('ListTab')}
            >
              <Ionicons name="rocket-outline" size={22} color="#FFE81F" />
              <Text style={styles.drawerItemText}>Yıldız Gemileri</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.drawerItem}
              onPress={() => goToTab('SavedTab')}
            >
              <Ionicons name="bookmark-outline" size={22} color="#FFE81F" />
              <Text style={styles.drawerItemText}>Kaydedilenler</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.drawerItem}
              onPress={() => goToTab('AboutTab')}
            >
              <Ionicons name="information-circle-outline" size={22} color="#FFE81F" />
              <Text style={styles.drawerItemText}>Hakkında</Text>
            </TouchableOpacity>
          </SafeAreaView>

          <TouchableOpacity
            style={styles.backdrop}
            activeOpacity={1}
            onPress={() => setDrawerOpen(false)}
          />
        </View>
      </Modal>
    </>
  );
}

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

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'rgba(0,0,0,0.65)',
  },
  drawer: {
    width: '72%',
    maxWidth: 290,
    backgroundColor: '#0B0E14',
    borderRightWidth: 1,
    borderRightColor: '#1F2937',
    paddingTop: 24,
  },
  drawerHeader: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#1F2937',
    marginBottom: 12,
  },
  drawerTitle: {
    color: '#FFE81F',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
  },
  drawerSub: {
    color: '#9CA3AF',
    fontSize: 13,
    marginTop: 2,
  },
  drawerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 20,
  },
  drawerItemText: {
    color: '#F9FAFB',
    fontSize: 16,
    marginLeft: 14,
    fontWeight: '500',
  },
  backdrop: {
    flex: 1,
  },
});
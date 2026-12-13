import React, { useState } from 'react';
import {
  View,
  Text,
  Modal,
  Switch,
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
import { useTheme } from '../context/ThemeContext';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function MainTabs({ navigation }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { isLight, colors, toggleTheme } = useTheme();

  const goToTab = (tabName) => {
    setDrawerOpen(false);
    navigation.navigate('HomeTabs', { screen: tabName });
  };

  return (
    <>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.accent,
          headerTitleStyle: { fontWeight: 'bold' },
          headerTitleAlign: 'center',
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => setDrawerOpen(true)}
              style={{ marginLeft: 16 }}
            >
              <Ionicons name="menu" size={26} color={colors.accent} />
            </TouchableOpacity>
          ),
          tabBarStyle: {
            backgroundColor: colors.background,
            borderTopColor: colors.border,
          },
          tabBarActiveTintColor: colors.accent,
          tabBarInactiveTintColor: colors.subtext,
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

      {/* Sol Yan Menü (Drawer) */}
      <Modal
        visible={drawerOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setDrawerOpen(false)}
      >
        <View style={styles.overlay}>
          <SafeAreaView
            style={[
              styles.drawer,
              { backgroundColor: colors.background, borderRightColor: colors.border },
            ]}
          >
            <View style={{ flex: 1 }}>
              <View style={[styles.drawerHeader, { borderBottomColor: colors.border }]}>
                <Ionicons name="planet" size={32} color={colors.accent} />
                <Text style={[styles.drawerTitle, { color: colors.accent }]}>
                  Star Wars Ansiklopedisi
                </Text>
                <Text style={[styles.drawerSub, { color: colors.subtext }]}>
                  K24 · Yıldız Gemileri
                </Text>
              </View>

              <TouchableOpacity
                style={styles.drawerItem}
                onPress={() => goToTab('ListTab')}
              >
                <Ionicons name="rocket-outline" size={22} color={colors.accent} />
                <Text style={[styles.drawerItemText, { color: colors.text }]}>
                  Yıldız Gemileri
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.drawerItem}
                onPress={() => goToTab('SavedTab')}
              >
                <Ionicons name="bookmark-outline" size={22} color={colors.accent} />
                <Text style={[styles.drawerItemText, { color: colors.text }]}>
                  Kaydedilenler
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.drawerItem}
                onPress={() => goToTab('AboutTab')}
              >
                <Ionicons
                  name="information-circle-outline"
                  size={22}
                  color={colors.accent}
                />
                <Text style={[styles.drawerItemText, { color: colors.text }]}>
                  Hakkında
                </Text>
              </TouchableOpacity>
            </View>

            {/* Aydınlık / Karanlık Tema Anahtarı */}
            <View style={[styles.themeRow, { borderTopColor: colors.border }]}>
              <View style={styles.themeLabelGroup}>
                <Ionicons
                  name={isLight ? 'sunny' : 'moon'}
                  size={20}
                  color={colors.accent}
                />
                <Text style={[styles.themeLabel, { color: colors.text }]}>
                  Aydınlık Mod
                </Text>
              </View>
              <Switch
                value={isLight}
                onValueChange={toggleTheme}
                trackColor={{ false: '#374151', true: '#93C5FD' }}
                thumbColor={isLight ? colors.accent : '#FFE81F'}
              />
            </View>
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
  const { colors } = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.accent,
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
    borderRightWidth: 1,
    paddingTop: 24,
    justifyContent: 'space-between',
  },
  drawerHeader: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    marginBottom: 12,
  },
  drawerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
  },
  drawerSub: {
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
    fontSize: 16,
    marginLeft: 14,
    fontWeight: '500',
  },
  themeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
  },
  themeLabelGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  themeLabel: {
    fontSize: 15,
    fontWeight: '600',
    marginLeft: 10,
  },
  backdrop: {
    flex: 1,
  },
});
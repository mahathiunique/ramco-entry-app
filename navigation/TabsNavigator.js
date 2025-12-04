import React from 'react'
import { Platform } from 'react-native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import DashboardScreen from '../screens/DashboardScreen'
import AttendanceScreen from '../screens/AttendanceScreen'
import ProfileScreen from '../screens/ProfileScreen'
import { Ionicons } from '@expo/vector-icons'
import { theme } from '../constants/theme'

const Tab = createBottomTabNavigator()

export default function TabsNavigator(){
  const insets = useSafeAreaInsets()
  const bottomInset = insets.bottom || (Platform.OS === 'android' ? 8 : 20)
  const baseHeight = Platform.OS === 'android' ? 56 : 72

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown:false,
        tabBarActiveTintColor: theme.palette.primary,
        tabBarInactiveTintColor: theme.palette.secondaryText,
        tabBarStyle: {
          // NOT absolute — keep in normal flow so it cannot be hidden
          height: baseHeight + bottomInset,
          paddingBottom: bottomInset > 0 ? bottomInset : (Platform.OS === 'android' ? 6 : 20),
          paddingTop: 6,
          backgroundColor: '#ffffff',
          borderTopWidth: 0.6,
          borderTopColor: '#e6e6ea',
          elevation: 6,
          shadowColor: '#000',
          shadowOpacity: 0.06,
          shadowRadius: 6,
          shadowOffset: { width: 0, height: -2 }
        },
        tabBarLabelStyle: { fontSize: 12 }
      }}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          tabBarIcon: ({ color }) => <Ionicons name="home" size={20} color={color} />,
          title: 'Dashboard'
        }}
      />

      <Tab.Screen
        name="Attendance"
        component={AttendanceScreen}
        options={{
          tabBarIcon: ({ color }) => <Ionicons name="time" size={20} color={color} />,
          title: 'Attendance'
        }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ color }) => <Ionicons name="person" size={20} color={color} />,
          title: 'Profile'
        }}
      />
    </Tab.Navigator>
  )
}

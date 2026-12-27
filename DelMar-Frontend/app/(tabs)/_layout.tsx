import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/theme';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{
      headerShown: false, tabBarActiveTintColor: colors.blue, tabBarInactiveTintColor: '#87939B',
      tabBarStyle: { height: 68, paddingTop: 8, paddingBottom: 9, borderTopColor: '#E8E6E0', backgroundColor: '#FFFFFF' },
      tabBarLabelStyle: { fontSize: 11, fontWeight: '600' }
    }}>
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: ({color,size}) => <Ionicons name="home-outline" color={color} size={size}/> }} />
      <Tabs.Screen name="menu" options={{ title: 'Menu', tabBarIcon: ({color,size}) => <Ionicons name="restaurant-outline" color={color} size={size}/> }} />
      <Tabs.Screen name="reservation" options={{ title: 'Booking', tabBarIcon: ({color,size}) => <Ionicons name="calendar-outline" color={color} size={size}/> }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: ({color,size}) => <Ionicons name="person-outline" color={color} size={size}/> }} />
    </Tabs>
  );
}

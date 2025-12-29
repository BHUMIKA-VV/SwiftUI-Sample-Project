import { Tabs } from 'expo-router';
import { Home, Info } from 'lucide-react-native';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: '#8E8E93',
        tabBarStyle: {
          backgroundColor: '#F2F2F7',
          borderTopColor: '#E5E5EA',
          borderTopWidth: 1,
        },
      }}>
      {/* Home tab - displays the home screen */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Home color={color} size={size} />
          ),
        }}
      />

      {/* Details tab - displays the details screen */}
      <Tabs.Screen
        name="details"
        options={{
          title: 'Details',
          tabBarIcon: ({ color, size }) => (
            <Info color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}

import { Tabs } from 'expo-router';
import { APP_THEME } from '../../constants/Theme';
import Entypo from '@expo/vector-icons/Entypo';

export default function NavigationTabs() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: APP_THEME.primaryGreen,
        tabBarInactiveTintColor: APP_THEME.textMuted,
        tabBarStyle: {
          backgroundColor: APP_THEME.darkBase,
          borderTopColor: APP_THEME.surfaceDark,
          borderTopWidth: 1,
          height: 70,
          paddingBottom: 8,
          paddingTop: 8,
        },
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Principal',
          tabBarIcon: () => <Entypo name="home" size={24} color={APP_THEME.accentGreen} />
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Ajustes',
          tabBarIcon: () => <Entypo name="cog" size={24} color={APP_THEME.accentGreen} />
        }}
      />
    </Tabs>
  );
}
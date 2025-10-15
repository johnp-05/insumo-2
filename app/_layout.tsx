import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { APP_THEME } from '../constants/Theme';

export default function AppLayout() {
  return (
    <>
      <StatusBar style="light" backgroundColor={APP_THEME.backgroundDark} />
      <Stack
        screenOptions={{
          headerShown: false
        }}
      >
      </Stack>
    </>
  );
}
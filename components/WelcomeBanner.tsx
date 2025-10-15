import { View, Text } from 'react-native';
import { APP_THEME } from '../constants/Theme';

export default function WelcomeBanner() {
  return (
    <View className="p-4 rounded-lg mb-4" style={{ backgroundColor: APP_THEME.surfaceDark }}>
      <Text className="text-xl font-bold mb-2" style={{ color: APP_THEME.textPrimary }}>
        ¡Hola! Disfruta tu música favorita
      </Text>
      <Text style={{ color: APP_THEME.textMuted }}>
        Explora una galaxia de música, podcasts y mucho más
      </Text>
    </View>
  );
}
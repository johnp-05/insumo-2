import { View, ImageBackground } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { APP_THEME } from '../../constants/Theme';
import WelcomeBanner from '../../components/WelcomeBanner';
import MusicLibrary from '../../components/MusicLibrary';
import PlayerBar from '../../components/PlayerBar';
import { LinearGradient } from 'expo-linear-gradient';

export default function HomeScreen() {
  return (
    <View className="flex-1" style={{ backgroundColor: APP_THEME.backgroundDark }}>
      {/* Fondo con gradiente */}
      <View 
        className="absolute top-0 left-0 right-0"
        style={{ 
          height: 300,
          background: `linear-gradient(180deg, ${APP_THEME.backgroundGradientStart} 0%, ${APP_THEME.backgroundGradientEnd} 100%)`,
        }}
      />
      
      {/* Efectos de luz decorativos */}
      <View
        className="absolute top-20 right-10 w-40 h-40 rounded-full"
        style={{
          backgroundColor: APP_THEME.primary,
          opacity: 0.1,
          filter: 'blur(60px)',
        }}
      />
      <View
        className="absolute top-60 left-10 w-32 h-32 rounded-full"
        style={{
          backgroundColor: APP_THEME.secondary,
          opacity: 0.08,
          filter: 'blur(50px)',
        }}
      />

      <SafeAreaView className="flex-1">
        <View className="flex-1">
          {/* Header con logo y stats */}
          <View className="px-4 pt-2 pb-4 flex-row justify-between items-center">
            <View className="flex-row items-center">
              <View
                className="w-10 h-10 rounded-2xl items-center justify-center mr-3"
                style={{
                  backgroundColor: APP_THEME.primary,
                  shadowColor: APP_THEME.primary,
                  shadowOffset: { width: 0, height: 0 },
                  shadowOpacity: 0.6,
                  shadowRadius: 12,
                }}
              >
                <Text className="text-xl">🎵</Text>
              </View>
              <View>
                <Text 
                  className="text-2xl font-black tracking-tight"
                  style={{ color: APP_THEME.textPrimary }}
                >
                  MusiFlow
                </Text>
                <Text 
                  className="text-xs"
                  style={{ color: APP_THEME.textMuted }}
                >
                  Tu música, tu mundo
                </Text>
              </View>
            </View>

            {/* Perfil */}
            <View className="flex-row items-center">
              <View
                className="w-10 h-10 rounded-full items-center justify-center"
                style={{
                  backgroundColor: APP_THEME.glassSurface,
                  borderWidth: 2,
                  borderColor: APP_THEME.primary,
                }}
              >
                <Text className="text-lg">👤</Text>
              </View>
            </View>
          </View>

          <View className="px-4 pt-2">
            <WelcomeBanner />
          </View>

          <MusicLibrary />

          <PlayerBar />
        </View>
      </SafeAreaView>
    </View>
  );
}
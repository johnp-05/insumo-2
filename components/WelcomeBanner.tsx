import { View, Text, ImageBackground } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { APP_THEME } from '../constants/Theme';
import { BlurView } from 'expo-blur';

export default function WelcomeBanner() {
  const currentHour = new Date().getHours();
  const greeting = currentHour < 12 ? '☀️ Buenos días' : currentHour < 18 ? '🌤️ Buenas tardes' : '🌙 Buenas noches';

  return (
    <View 
      className="rounded-3xl overflow-hidden mb-6"
      style={{
        shadowColor: APP_THEME.shadowColor,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.6,
        shadowRadius: 20,
        elevation: 12,
      }}
    >
      {/* Fondo con gradiente */}
      <View 
        className="p-6 relative"
        style={{
          backgroundColor: APP_THEME.glassSurface,
          borderWidth: 1,
          borderColor: APP_THEME.glassBorder,
        }}
      >
        {/* Efecto de brillo superior */}
        <View 
          className="absolute top-0 left-0 right-0 h-1"
          style={{
            background: `linear-gradient(90deg, ${APP_THEME.primary}, ${APP_THEME.secondary}, ${APP_THEME.tertiary})`,
          }}
        />
        
        {/* Contenido */}
        <View className="flex-row items-center justify-between">
          <View className="flex-1">
            <Text 
              className="text-3xl font-black mb-2 tracking-tight"
              style={{ color: APP_THEME.textPrimary }}
            >
              {greeting}
            </Text>
            <Text 
              className="text-base leading-6"
              style={{ color: APP_THEME.textSecondary }}
            >
              Descubre nueva música diseñada para ti
            </Text>
          </View>
          
          {/* Icono decorativo con glow */}
          <View
            className="w-16 h-16 rounded-2xl items-center justify-center ml-4"
            style={{
              backgroundColor: APP_THEME.primary,
              shadowColor: APP_THEME.primary,
              shadowOffset: { width: 0, height: 0 },
              shadowOpacity: 0.8,
              shadowRadius: 16,
              elevation: 8,
            }}
          >
            <Text className="text-3xl">🎵</Text>
          </View>
        </View>

        {/* Indicador de estado */}
        <View className="flex-row items-center mt-4 pt-4 border-t" style={{ borderTopColor: APP_THEME.glassBorder }}>
          <View 
            className="w-2 h-2 rounded-full mr-2"
            style={{ backgroundColor: APP_THEME.success }}
          />
          <Text className="text-sm" style={{ color: APP_THEME.textMuted }}>
            24 nuevas canciones disponibles
          </Text>
        </View>
      </View>
    </View>
  );
}
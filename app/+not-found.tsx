import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { APP_THEME } from '../constants/Theme';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

export default function PageNotFound() {
  const navigation = useRouter();

  const navigateHome = () => {
    navigation.replace('/');
  };

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: APP_THEME.backgroundDark }}>
      <View className="flex-1 justify-center items-center">
        <FontAwesome6 className="text-6xl mb-4" name="file-circle-exclamation" size={30} color={APP_THEME.accentGreen} />
        <Text className="text-3xl font-bold mb-2" style={{ color: APP_THEME.textPrimary }}>
          404: Página No Encontrada
        </Text>
        <TouchableOpacity
          className="px-8 py-4 rounded-full mt-8 active:opacity-80"
          style={{ backgroundColor: APP_THEME.primaryGreen }}
          onPress={navigateHome}
        >
          <Text className="font-bold" style={{ color: APP_THEME.textPrimary }}>
            Regresar al Inicio
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
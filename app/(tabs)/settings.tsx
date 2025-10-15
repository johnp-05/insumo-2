import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { APP_THEME } from '../../constants/Theme';

export default function SettingsScreen() {
  const navigation = useRouter();

  const performLogout = () => {
    navigation.replace('/');
  };

  const settingsOptions = ['Perfil', 'Alertas', 'Audio', 'Seguridad'];

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: APP_THEME.backgroundDark }}>
      <ScrollView className="flex-1 p-4">
        {settingsOptions.map((option) => (
          <TouchableOpacity
            key={option}
            className="p-4 mb-2 rounded-lg active:opacity-70 text-center"
            style={{ backgroundColor: APP_THEME.surfaceDark }}
          >
            <Text style={{ color: APP_THEME.textPrimary }} className='text-center'>{option}</Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          className="p-4 mt-4 rounded-lg active:opacity-80"
          style={{ backgroundColor: APP_THEME.errorRed }}
          onPress={performLogout}
        >
          <Text className="text-center font-bold " style={{ color: APP_THEME.textPrimary }}>
            Salir de la Cuenta
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
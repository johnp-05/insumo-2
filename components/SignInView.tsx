import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import { APP_THEME } from '../constants/Theme';

interface SignInViewProps {
  onAuthenticate: () => void;
  onNavigateToSignUp: () => void;
}

export default function SignInView({ onAuthenticate, onNavigateToSignUp }: SignInViewProps) {
  const [userEmail, setUserEmail] = useState('');
  const [userPass, setUserPass] = useState('');

  const handleLogin = () => {
    onAuthenticate();
  };

  return (
    <View className="w-full px-6">
      <Text className="text-3xl font-bold mb-8 text-center" style={{ color: APP_THEME.textPrimary }}>
        Acceder
      </Text>
      
      <TextInput
        className="w-full p-4 mb-4 rounded-lg"
        style={{ backgroundColor: APP_THEME.surfaceDark, color: APP_THEME.textPrimary }}
        placeholder="Correo electrónico"
        placeholderTextColor={APP_THEME.textMuted}
        value={userEmail}
        onChangeText={setUserEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      
      <TextInput
        className="w-full p-4 mb-6 rounded-lg"
        style={{ backgroundColor: APP_THEME.surfaceDark, color: APP_THEME.textPrimary }}
        placeholder="Clave de acceso"
        placeholderTextColor={APP_THEME.textMuted}
        value={userPass}
        onChangeText={setUserPass}
        secureTextEntry
      />
      
      <TouchableOpacity
        className="w-full p-4 rounded-full mb-4 active:opacity-80"
        style={{ backgroundColor: APP_THEME.primaryGreen }}
        onPress={handleLogin}
      >
        <Text className="text-center font-bold text-lg" style={{ color: APP_THEME.textPrimary }}>
          Entrar
        </Text>
      </TouchableOpacity>
      
      <TouchableOpacity className="mt-4 active:opacity-70" onPress={onNavigateToSignUp}>
        <Text className="text-center" style={{ color: APP_THEME.textMuted }}>
          ¿Primera vez aquí? <Text style={{ color: APP_THEME.primaryGreen }}>Crear cuenta</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
}
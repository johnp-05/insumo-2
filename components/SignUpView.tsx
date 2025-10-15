import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import { APP_THEME } from '../constants/Theme';

interface SignUpViewProps {
  onAuthenticate: () => void;
  onNavigateToSignIn: () => void;
}

export default function SignUpView({ onAuthenticate, onNavigateToSignIn }: SignUpViewProps) {
  const [fullName, setFullName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userPass, setUserPass] = useState('');

  const handleSignUp = () => {
    onAuthenticate();
  };

  return (
    <View className="w-full px-6">
      <Text className="text-3xl font-bold mb-8 text-center" style={{ color: APP_THEME.textPrimary }}>
        Crear Cuenta
      </Text>
      
      <TextInput
        className="w-full p-4 mb-4 rounded-lg"
        style={{ backgroundColor: APP_THEME.surfaceDark, color: APP_THEME.textPrimary }}
        placeholder="Nombre completo"
        placeholderTextColor={APP_THEME.textMuted}
        value={fullName}
        onChangeText={setFullName}
      />
      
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
        onPress={handleSignUp}
      >
        <Text className="text-center font-bold text-lg" style={{ color: APP_THEME.textPrimary }}>
          Crear Cuenta
        </Text>
      </TouchableOpacity>
      
      <TouchableOpacity className="mt-4 active:opacity-70" onPress={onNavigateToSignIn}>
        <Text className="text-center" style={{ color: APP_THEME.textMuted }}>
          ¿Ya eres miembro? <Text style={{ color: APP_THEME.primaryGreen }}>Acceder ahora</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
}
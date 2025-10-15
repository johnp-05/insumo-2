import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { useState } from 'react';
import { APP_THEME } from '../constants/Theme';
import { FontAwesome6 } from '@expo/vector-icons';

interface SignUpViewProps {
  onAuthenticate: () => void;
  onNavigateToSignIn: () => void;
}

export default function SignUpView({ onAuthenticate, onNavigateToSignIn }: SignUpViewProps) {
  const [fullName, setFullName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userPass, setUserPass] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSignUp = () => {
    onAuthenticate();
  };

  return (
    <ScrollView className="w-full px-6" showsVerticalScrollIndicator={false}>
      <View
        className="rounded-3xl p-8"
        style={{
          backgroundColor: APP_THEME.glassSurface,
          borderWidth: 1,
          borderColor: APP_THEME.glassBorder,
          shadowColor: APP_THEME.secondary,
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.3,
          shadowRadius: 24,
          elevation: 10,
        }}
      >
        {/* Header */}
        <View className="items-center mb-8">
          <View
            className="w-20 h-20 rounded-3xl items-center justify-center mb-4"
            style={{
              backgroundColor: APP_THEME.secondary,
              shadowColor: APP_THEME.secondary,
              shadowOffset: { width: 0, height: 0 },
              shadowOpacity: 0.8,
              shadowRadius: 20,
              elevation: 8,
            }}
          >
            <FontAwesome6 name="user-plus" size={32} color="#FFFFFF" />
          </View>
          
          <Text 
            className="text-4xl font-black tracking-tight mb-2"
            style={{ color: APP_THEME.textPrimary }}
          >
            Únete Ahora
          </Text>
          <Text 
            className="text-base text-center"
            style={{ color: APP_THEME.textSecondary }}
          >
            Crea tu cuenta y disfruta música ilimitada
          </Text>
        </View>

        {/* Input Nombre */}
        <View className="mb-4">
          <Text 
            className="text-sm font-bold mb-2 ml-1"
            style={{ color: APP_THEME.textSecondary }}
          >
            NOMBRE COMPLETO
          </Text>
          <View
            className="flex-row items-center px-4 py-4 rounded-2xl"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.03)',
              borderWidth: 1,
              borderColor: APP_THEME.glassBorder,
            }}
          >
            <FontAwesome6 
              name="user" 
              size={18} 
              color={APP_THEME.textMuted} 
              style={{ marginRight: 12 }}
            />
            <TextInput
              className="flex-1"
              style={{ color: APP_THEME.textPrimary }}
              placeholder="Tu nombre completo"
              placeholderTextColor={APP_THEME.textMuted}
              value={fullName}
              onChangeText={setFullName}
            />
          </View>
        </View>

        {/* Input Email */}
        <View className="mb-4">
          <Text 
            className="text-sm font-bold mb-2 ml-1"
            style={{ color: APP_THEME.textSecondary }}
          >
            CORREO ELECTRÓNICO
          </Text>
          <View
            className="flex-row items-center px-4 py-4 rounded-2xl"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.03)',
              borderWidth: 1,
              borderColor: APP_THEME.glassBorder,
            }}
          >
            <FontAwesome6 
              name="envelope" 
              size={18} 
              color={APP_THEME.textMuted} 
              style={{ marginRight: 12 }}
            />
            <TextInput
              className="flex-1"
              style={{ color: APP_THEME.textPrimary }}
              placeholder="tu@email.com"
              placeholderTextColor={APP_THEME.textMuted}
              value={userEmail}
              onChangeText={setUserEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>
        </View>
        
        {/* Input Password */}
        <View className="mb-6">
          <Text 
            className="text-sm font-bold mb-2 ml-1"
            style={{ color: APP_THEME.textSecondary }}
          >
            CONTRASEÑA
          </Text>
          <View
            className="flex-row items-center px-4 py-4 rounded-2xl"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.03)',
              borderWidth: 1,
              borderColor: APP_THEME.glassBorder,
            }}
          >
            <FontAwesome6 
              name="lock" 
              size={18} 
              color={APP_THEME.textMuted} 
              style={{ marginRight: 12 }}
            />
            <TextInput
              className="flex-1"
              style={{ color: APP_THEME.textPrimary }}
              placeholder="Mínimo 8 caracteres"
              placeholderTextColor={APP_THEME.textMuted}
              value={userPass}
              onChangeText={setUserPass}
              secureTextEntry={!showPassword}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <FontAwesome6 
                name={showPassword ? "eye" : "eye-slash"} 
                size={18} 
                color={APP_THEME.textMuted} 
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Indicador de fortaleza de contraseña */}
        <View className="mb-6">
          <View className="flex-row items-center mb-2">
            <View className="flex-1 flex-row">
              <View 
                className="h-1.5 flex-1 rounded-full mr-1"
                style={{ backgroundColor: userPass.length > 0 ? APP_THEME.error : APP_THEME.glassBorder }}
              />
              <View 
                className="h-1.5 flex-1 rounded-full mr-1"
                style={{ backgroundColor: userPass.length >= 6 ? APP_THEME.warning : APP_THEME.glassBorder }}
              />
              <View 
                className="h-1.5 flex-1 rounded-full"
                style={{ backgroundColor: userPass.length >= 8 ? APP_THEME.success : APP_THEME.glassBorder }}
              />
            </View>
          </View>
          <Text className="text-xs ml-1" style={{ color: APP_THEME.textMuted }}>
            {userPass.length === 0 ? 'La contraseña debe tener al menos 8 caracteres' :
             userPass.length < 6 ? '🔴 Débil' :
             userPass.length < 8 ? '🟡 Media' : '🟢 Fuerte'}
          </Text>
        </View>

        {/* Botón de registro */}
        <TouchableOpacity
          className="py-4 rounded-2xl mb-6 active:scale-98"
          style={{
            backgroundColor: APP_THEME.secondary,
            shadowColor: APP_THEME.secondary,
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.6,
            shadowRadius: 16,
            elevation: 8,
          }}
          onPress={handleSignUp}
        >
          <Text 
            className="text-center font-black text-lg tracking-wide"
            style={{ color: '#FFFFFF' }}
          >
            CREAR CUENTA
          </Text>
        </TouchableOpacity>

        {/* Términos y condiciones */}
        <Text 
          className="text-xs text-center mb-6 leading-5"
          style={{ color: APP_THEME.textMuted }}
        >
          Al registrarte, aceptas nuestros{' '}
          <Text style={{ color: APP_THEME.secondary }}>
            Términos de Servicio
          </Text>
          {' '}y{' '}
          <Text style={{ color: APP_THEME.secondary }}>
            Política de Privacidad
          </Text>
        </Text>

        {/* Divider */}
        <View className="flex-row items-center mb-6">
          <View className="flex-1 h-px" style={{ backgroundColor: APP_THEME.glassBorder }} />
          <Text className="mx-4 text-sm" style={{ color: APP_THEME.textMuted }}>
            O REGÍSTRATE CON
          </Text>
          <View className="flex-1 h-px" style={{ backgroundColor: APP_THEME.glassBorder }} />
        </View>

        {/* Botones sociales */}
        <View className="flex-row justify-between mb-6">
          <TouchableOpacity
            className="flex-1 mr-2 py-3 rounded-2xl flex-row items-center justify-center active:opacity-70"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.03)',
              borderWidth: 1,
              borderColor: APP_THEME.glassBorder,
            }}
          >
            <FontAwesome6 name="google" size={20} color="#EA4335" />
          </TouchableOpacity>
          
          <TouchableOpacity
            className="flex-1 ml-2 py-3 rounded-2xl flex-row items-center justify-center active:opacity-70"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.03)',
              borderWidth: 1,
              borderColor: APP_THEME.glassBorder,
            }}
          >
            <FontAwesome6 name="apple" size={20} color={APP_THEME.textPrimary} />
          </TouchableOpacity>
        </View>
        
        {/* Link login */}
        <TouchableOpacity 
          className="active:opacity-70"
          onPress={onNavigateToSignIn}
        >
          <Text className="text-center text-base" style={{ color: APP_THEME.textSecondary }}>
            ¿Ya tienes cuenta?{' '}
            <Text className="font-bold" style={{ color: APP_THEME.secondary }}>
              Inicia sesión
            </Text>
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
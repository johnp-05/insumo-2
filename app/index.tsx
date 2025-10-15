import "@/global.css"

import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { APP_THEME } from '../constants/Theme';
import SignInView from '../components/SignInView';
import SignUpView from '../components/SignUpView';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

export default function AuthScreen() {
  const navigation = useRouter();
  const [displaySignIn, setDisplaySignIn] = useState(true);

  const handleAuthSuccess = () => {
    navigation.replace('/(tabs)');
  };

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: APP_THEME.backgroundDark }}>
      <View className="flex-1 justify-center items-center">
        <FontAwesome6 className="text-6xl mb-8" name="music" size={30} color={APP_THEME.accentGreen} />
        
        {displaySignIn ? (
          <SignInView
            onAuthenticate={handleAuthSuccess}
            onNavigateToSignUp={() => setDisplaySignIn(false)}
          />
        ) : (
          <SignUpView
            onAuthenticate={handleAuthSuccess}
            onNavigateToSignIn={() => setDisplaySignIn(true)}
          />
        )}
      </View>
    </SafeAreaView>
  );
}
import { View, Text, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import { APP_THEME } from '../constants/Theme';
import { Entypo, FontAwesome6 } from '@expo/vector-icons';

export default function PlayerBar() {
  const [playbackActive, setPlaybackActive] = useState(false);

  const togglePlayback = () => {
    setPlaybackActive(!playbackActive);
  };

  return (
    <View
      className="p-4 border-t flex-row items-center justify-between"
      style={{ backgroundColor: APP_THEME.surfaceDark, borderTopColor: APP_THEME.backgroundDark }}
    >
      <View className="flex-row items-center flex-1">
        <View
          className="w-12 h-12 rounded mr-3 items-center justify-center"
          style={{ backgroundColor: APP_THEME.primaryGreen }}
        >
          <FontAwesome6 name="music" size={20} color={APP_THEME.darkBase} />
        </View>
        <View className="flex-1">
          <Text className="font-bold" style={{ color: APP_THEME.textPrimary }}>
            Título de la Pista
          </Text>
          <Text className="text-sm" style={{ color: APP_THEME.textMuted }}>
            Intérprete
          </Text>
        </View>
      </View>
      
      <View className="flex-row items-center">
        <TouchableOpacity className="p-2 active:opacity-70">
          <Entypo name="heart" size={24} color={APP_THEME.accentGreen} />
        </TouchableOpacity>
        <TouchableOpacity
          className="p-2 active:opacity-70"
          onPress={togglePlayback}
        >
          {playbackActive ? (
            <Entypo name="controller-paus" size={24} color={APP_THEME.accentGreen} />
          ) : (
            <Entypo name="controller-play" size={24} color={APP_THEME.accentGreen} />
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import { APP_THEME } from '../constants/Theme';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

export default function MusicLibrary() {
  const [activeGenre, setActiveGenre] = useState('Rock');
  
  const musicCategories = ['Jazz', 'Hip Hop', 'Electrónica', 'Clásica','Rock', 'Pop'];
  const collections = [
    { id: 1, title: 'Para ti', trackCount: 150 },
    { id: 2, title: 'Novedades', trackCount: 530 },
    { id: 3, title: 'Favs', trackCount: 100 },
    { id: 4, title: 'Hits', trackCount: 85 },
  ];

  return (
    <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
      <View className="p-4">
        <Text className="text-2xl font-bold mb-2" style={{ color: APP_THEME.textPrimary }}>
          Categorías Musicales
        </Text>
        
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="mb-6"
        >
          {musicCategories.map((category) => (
            <TouchableOpacity
              key={category}
              className="mr-3 px-6 py-3 rounded-full active:opacity-80"
              style={{
                backgroundColor: activeGenre === category ? APP_THEME.primaryGreen : APP_THEME.surfaceDark,
              }}
              onPress={() => setActiveGenre(category)}
            >
              <Text className="font-bold" style={{ color: APP_THEME.textPrimary }}>
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Text className="text-2xl font-bold mb-4" style={{ color: APP_THEME.textPrimary }}>
          Te Recomendamos
        </Text>
        
        {collections.map((collection) => (
          <TouchableOpacity
            key={collection.id}
            className="flex-row items-center p-4 mb-3 rounded-lg active:opacity-70"
            style={{ backgroundColor: APP_THEME.surfaceDark }}
          >
            <View
              className="w-16 h-16 rounded mr-4 items-center justify-center"
              style={{ backgroundColor: APP_THEME.primaryGreen }}
            >
              <FontAwesome6 name="music" size={20} color={APP_THEME.darkBase} />
            </View>
            <View className="flex-1">
              <Text className="text-lg font-bold" style={{ color: APP_THEME.textPrimary }}>
                {collection.title}
              </Text>
              <Text style={{ color: APP_THEME.textMuted }}>
                {collection.trackCount} temas
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { APP_THEME } from '../../constants/Theme';
import WelcomeBanner from '../../components/WelcomeBanner';
import MusicLibrary from '../../components/MusicLibrary';
import PlayerBar from '../../components/PlayerBar';

export default function HomeScreen() {

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: APP_THEME.backgroundDark }}>
      <View className="flex-1">
        <View
          className="p-4 flex-row justify-between items-center border-b"
          style={{ borderBottomColor: APP_THEME.surfaceDark }}
        >
        </View>

        <View className="px-4 pt-4">
          <WelcomeBanner />
        </View>

        <MusicLibrary />

        <PlayerBar />
      </View>
    </SafeAreaView>
  );
}
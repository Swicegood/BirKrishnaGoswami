import { AppLayoutProvider, appScreenLayout } from '../hooks/useAppLayout';
import { refreshAndroidAutoCatalog } from '../services/androidAuto';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { SplashScreen, Stack, usePathname } from 'expo-router';
import { useEffect } from 'react';
import { StyleSheet, Platform } from 'react-native';
import CustomHeaderMain from '../components/CustomHeaderMain';
import TrackPlayer, { PlayerCommand } from '@rntp/player';
import logger from '../utils/logger';
import { registerBackgroundFetch, unregisterBackgroundFetch } from '../backgroundFetch';

export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary,
} from 'expo-router';

export const unstable_settings = {
  // Ensure that reloading on `/modal` keeps a back button present.
  initialRouteName: '(drawer)',
};

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    OblikBold: require('../assets/fonts/Oblik-Bold.otf'),
    UbuntuRegular: require('../assets/fonts/Ubuntu-Regular.ttf'),
    PacificoRegular: require('../assets/fonts/Pacifico-Regular.ttf'),
    ...FontAwesome.font,
  })

  // Expo Router uses Error Boundaries to catch errors in the navigation tree.
  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      logger.info('Fonts loaded successfully', { fontCount: Object.keys(FontAwesome.font).length + 4 }, 'AppLayout');
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  // Initialize TrackPlayer and Background Fetch
  useEffect(() => {
    if (!loaded) return;

    const setupTrackPlayer = async () => {
      try {
        if (Platform.OS === 'web') {
          logger.info('TrackPlayer not needed on web platform', { platform: Platform.OS }, 'TrackPlayer');
          return;
        }

        if (!TrackPlayer) {
          logger.warn('TrackPlayer is not available - skipping setup', null, 'TrackPlayer');
          return;
        }

        TrackPlayer.setupPlayer({
          contentType: 'speech',
          handleAudioBecomingNoisy: true,
          android: {
            wakeMode: 'network',
            taskRemovedBehavior: 'continue',
          },
        });

        TrackPlayer.setCommands({
          capabilities: [
            PlayerCommand.PlayPause,
            PlayerCommand.Next,
            PlayerCommand.Previous,
            PlayerCommand.Seek,
          ],
        });

        void refreshAndroidAutoCatalog();

        logger.info('TrackPlayer setup complete with background capabilities', { platform: Platform.OS }, 'TrackPlayer');

        await registerBackgroundFetch();
      } catch (error) {
        logger.error('Error setting up TrackPlayer', { error: error instanceof Error ? error.message : String(error), platform: Platform.OS }, 'TrackPlayer');
      }
    };

    setupTrackPlayer();

    return () => {
      try {
        if (TrackPlayer && Platform.OS !== 'web') {
          logger.info('TrackPlayer cleanup', { platform: Platform.OS }, 'TrackPlayer');
        }
        unregisterBackgroundFetch();
      } catch (error) {
        logger.error('Error during TrackPlayer cleanup', { error: error instanceof Error ? error.message : String(error), platform: Platform.OS }, 'TrackPlayer');
      }
    };
  }, [loaded]);

  if (!loaded) {
    logger.debug('App not loaded yet, waiting for fonts', null, 'AppLayout');
    return null;
  }

  return <AppLayoutProvider><RootLayoutNav /></AppLayoutProvider>;
}

function RootLayoutNav() {
  const pathname = usePathname();

  // Log navigation changes
  useEffect(() => {
    logger.info('Navigation changed', { pathname }, 'Navigation');
  }, [pathname]);

  // Test debug logging
  useEffect(() => {
    logger.info('App started', {
      isDebugEnabled: logger.isDebugEnabled(),
      platform: Platform.OS,
      timestamp: new Date().toISOString()
    }, 'AppStart');
  }, []);

  return (
    <>
      <Stack screenLayout={appScreenLayout}
        screenOptions={{
          headerShown: false,
          headerStyle: { backgroundColor: '#ED4D4E' },
          headerTintColor: 'white'
        }}
      >
        <Stack.Screen name="YoutubePlayer" options={{ animation: 'none', headerShown: true, title: 'VIDEOS' }} />
        <Stack.Screen name="AudioStartScreen" options={{ headerShown: true, title: 'AUDIO' }} />
        <Stack.Screen name="AudioScreen" options={{ header: () => null }} />
        <Stack.Screen name="ChantingScreen" options={{ headerShown: true, title: 'CHANTING' }} />
        <Stack.Screen name="CustomImageGalleryScreen" options={{ headerShown: true, title: 'PHOTOS' }} />
        <Stack.Screen name="DayScreen" options={{ headerShown: true, title: 'AUDIO' }} />
        <Stack.Screen name="DeitiesScreen" options={{ headerShown: true, title: 'DEITIES' }} />
        <Stack.Screen name="DeityGallery" options={{ headerShown: true, title: 'DEITIES' }} />
        <Stack.Screen name="BooksScreen" options={{ headerShown: true, title: 'BOOKS' }} />
        <Stack.Screen name="BlogScreen" options={{ headerShown: true, title: 'BLOG' }} />
        <Stack.Screen name="DonationScreen" options={{ headerShown: true, title: 'DONATE' }} />
        <Stack.Screen name="EbooksScreen" options={{ headerShown: true, title: 'EBOOKS' }} />
        <Stack.Screen name="FilesScreen" options={{ header: () => null }} />
        <Stack.Screen name="FolderScreen" options={{ headerShown: true, title: 'AUDIO' }} />
        <Stack.Screen name="GalleryScreen" options={{ headerShown: true, title: 'GALLERY' }} />
        <Stack.Screen name="GurudevaPicsScreen" options={{ headerShown: true, title: 'PHOTOS' }} />
        <Stack.Screen name="MemoriesScreen" options={{ headerShown: true, title: 'MEMORIES' }} />
        <Stack.Screen name="MonthScreen" options={{ headerShown: true, title: 'AUDIO' }} />
        <Stack.Screen name="NewsItemScreen" options={{ headerShown: true, title: 'NEWS' }} />
        <Stack.Screen name="PdfViewScreen" options={{ headerShown: true, title: 'PDF' }} />
        <Stack.Screen name="PhotosScreen" options={{ headerShown: true, title: 'PHOTOS' }} />
        <Stack.Screen name="PicturesScreen" options={{ headerShown: true, title: 'PICTURES' }} />
        <Stack.Screen name="PlaylistScreen" options={{ headerShown: true, title: 'PLAYLIST' }} />
        <Stack.Screen name="PurchaseScreen" options={{ headerShown: true, title: 'BOOKS' }} />
        <Stack.Screen name="QuoteScreen" options={{ headerShown: true, title: 'QUOTE' }} />
        <Stack.Screen name="ReadVPScreen" options={{ headerShown: true, title: 'VYASA PUJA' }} />
        <Stack.Screen name="SearchYouTubeScreen" options={{ headerShown: true, title: 'VIDEOS' }} />
        <Stack.Screen name="TemplesScreen" options={{ headerShown: true, title: 'TEMPLES' }} />
        <Stack.Screen name="YearScreen" options={{ headerShown: true, title: 'AUDIO' }} />
        <Stack.Screen name="DebugLogsScreen" options={{ headerShown: true, title: 'DEBUG LOGS' }} />
        <Stack.Screen name="VPBooksScreen" options={{ headerShown: true, title: 'VP BOOKS' }} />
        <Stack.Screen name="(tabs2)" options={{ headerShown: true, title: 'MEMORIES' }} />
        <Stack.Screen name="(tabs3)" options={{ headerShown: true, title: 'VYASA PUJA' }} />
        <Stack.Screen name="[...missing]" options={{ headerShown: true, title: 'Oops!' }} />
      </Stack>
    </>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#993D39', // Use the same color as your header
  },
});

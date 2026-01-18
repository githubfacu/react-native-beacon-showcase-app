import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { Stack } from 'expo-router';

import { allRoutes } from '@/constants/Routes';
import { useThemeColor } from '@/presentation/theme/hooks/use-theme-color';

import { BeaconProvider } from '@/presentation/context/BeaconContext';
import { ThemeChangerProvider } from '@/presentation/context/ThemeChangerContext';
import "../global.css";

export default function RootLayout() {
  const backgroundColor = useThemeColor({}, 'background')
  const textColor = useThemeColor({}, 'text')

  return (
    <GestureHandlerRootView
      style={{ backgroundColor: `${backgroundColor}`, flex: 1}}
    >
      <ThemeChangerProvider>
        <BeaconProvider>
          <Stack
            screenOptions={{
              headerShadowVisible: false,
              contentStyle: {
                backgroundColor: backgroundColor
              },
              headerStyle: {
                backgroundColor: backgroundColor,
              },
              headerTitleStyle: {
                color: textColor
              },
            }}
          >
            <Stack.Screen
              name='index'
              options={{
                title: 'Menu',
                headerTitleStyle: {
                  fontSize: 20,
                }
              }}
            />
            {
              allRoutes.map((route) => (
              <Stack.Screen
                key={ route.name }
                name={ route.name }
                options={{
                  title: route.title,
                  headerShown: route.headerShown
                }}
              />
              ))
            }
          </Stack>
        </BeaconProvider>
      </ThemeChangerProvider>
    </GestureHandlerRootView>
  );
}

import { BeaconColorLabels } from '@/infraestructure/interfaces/beacon.colors';
import { useBeaconContext } from '@/presentation/context/BeaconContext';
import { useThemeChangerContext } from '@/presentation/context/ThemeChangerContext';
import { BeaconColorButton } from '@/presentation/theme/components/BeaconColorButton';
import { ThemedText } from '@/presentation/theme/components/themed-text';
import { ThemedView } from '@/presentation/theme/components/themed-view';
import ThemedCard from '@/presentation/theme/components/ThemedCard';
import ThemedSwitch from '@/presentation/theme/components/ThemedSwitch';
import { useState } from 'react';
import { View } from 'react-native';

const SettingsScreen = () => {

  const { toggleTheme, currenTheme } = useThemeChangerContext();
  const { beaconColor, setBeaconColor } = useBeaconContext();

  const [darkModeSettings, setDarkModeSettings] = useState({
    darkMode: currenTheme === 'dark',
  });

  const setDarkMode = (value: boolean) => {
    toggleTheme()
    setDarkModeSettings({
      darkMode: value,
    });
  };

  return (
    <ThemedView className='mx-4'>
      <ThemedCard className='mt-5 bg-gray-200 dark:bg-gray-800'>
        <ThemedSwitch
          text='Modo oscuro'
          value={ darkModeSettings.darkMode }
          onValueChange={ setDarkMode }
        />
      </ThemedCard>

      <ThemedCard className="mt-5">
        <View className="mb-4 flex-row justify-between items-center">
          <ThemedText>
            Color
          </ThemedText>
          <ThemedText>
            { BeaconColorLabels[beaconColor] }
          </ThemedText>
        </View>

        <View className="flex-row gap-1 p-1 bg-gray-200 dark:bg-gray-800 rounded-md h-[55px]">
          {(['white', 'yellow', 'red'] as const).map((color) => (
            <View key={color} className="flex-1">
              <BeaconColorButton
                labelText={BeaconColorLabels[color]}
                color={color}
                selected={beaconColor === color}
                onPress={() => setBeaconColor(color)}
              />
            </View>
          ))}
        </View>
      </ThemedCard>

    </ThemedView>
  );
};
export default SettingsScreen;
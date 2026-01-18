import { useBeaconContext } from '@/presentation/context/BeaconContext';
import { Pressable, View } from 'react-native';
import { ThemedText } from './themed-text';

interface PauseButtonProps {
    textContent: string;
    onPress: () => void;
}

const PauseButton = ({ textContent, onPress }: PauseButtonProps) => {
  const { beaconColor } = useBeaconContext();
  
  return (
      <Pressable
        onPress={ onPress }
        className='z-10'
        accessibilityRole="button"
        accessibilityLabel="Volver"
      >
        <View className='rounded-lg border-2'>
          <View 
            className="rounded-lg border flex flex-row items-center justify-center gap-3 px-4 py-3 bg-black"
            style={{ borderColor: beaconColor }}
          >
            <ThemedText style={{ color: 'white' }}>
                {textContent}
            </ThemedText>    
          </View>
        </View>
      </Pressable>    
  );
};

export default PauseButton;
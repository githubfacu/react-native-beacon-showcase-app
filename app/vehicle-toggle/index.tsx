import { useEffect, useRef } from 'react';
import { Animated, Dimensions, View } from 'react-native';

import { BeaconColors } from '@/infraestructure/interfaces/beacon.colors';
import { useBeaconContext } from '@/presentation/context/BeaconContext';
import BackButton from '@/presentation/theme/components/BackButton';
import SpeedSelector from '@/presentation/theme/components/SpeedSelector';
import { useSpeed } from '@/presentation/theme/hooks/use-speed';

const { width, height } = Dimensions.get('window');

const GAP = 2;

const TARGET_LED_SIZE = 250;

const COLS = Math.ceil(width / (TARGET_LED_SIZE));
const ROWS = Math.ceil(height / (TARGET_LED_SIZE + GAP)) + 1;

const LED_SIZE = (width - GAP * (COLS + 1)) / COLS;
const TOTAL = COLS * ROWS + 1;

const VehicleToggle = () => {
  const { beaconColor } = useBeaconContext();
  const beacon = BeaconColors[beaconColor];
  const { speed, setSpeed } = useSpeed({ initialValue: 1 });

  const opacity = useRef(new Animated.Value(1)).current;

  const durationAccordingToSpeed = 600 / speed;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0,
          duration: durationAccordingToSpeed,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: durationAccordingToSpeed,
          useNativeDriver: true,
        }),
      ])
    );

    animation.start();
    return () => animation.stop();
  }, [speed, opacity, durationAccordingToSpeed]);

  return (
    <View className="flex-1 bg-black">
      <View className='absolute top-0 left-0 bottom-0 right-4 items-end justify-start'>
        <BackButton />        
      </View>
      <View className='absolute bottom-0 right-0 items-center justify-center'>
        <SpeedSelector 
          speed={speed}
          onChange={setSpeed}
        />
      </View>

      <Animated.View
        style={{
          opacity,
          flexDirection: 'row',
          flexWrap: 'wrap',
          gap: GAP,
          padding: GAP,
          overflow: 'hidden',
          shadowColor: beacon.glow,
          shadowOpacity: 1,
          shadowRadius: 30,
          elevation: 30,
        }}
      >
        {Array.from({ length: TOTAL }).map((_, i) => (
          <View
            key={i}
            style={{
              width: LED_SIZE,
              height: LED_SIZE,
              backgroundColor: beacon.solid,
              borderRadius: 4,
            }}
          />
        ))}
      </Animated.View>
    </View>
  );
};

export default VehicleToggle;

import { useEffect, useRef } from 'react';
import { Animated, Dimensions, View } from 'react-native';

import { BeaconColors } from '@/infraestructure/interfaces/beacon.colors';
import { useBeaconContext } from '@/presentation/context/BeaconContext';
import BackButton from '@/presentation/theme/components/BackButton';
import SpeedSelector from '@/presentation/theme/components/SpeedSelector';
import { useSpeed } from '@/presentation/theme/hooks/use-speed';

const { width, height } = Dimensions.get('window');

const GAP = 2;
const STRIPES = 6;

const isHorizontal = width >= height;

const STRIPE_SIZE = Math.floor(
  (isHorizontal ? width : height) - GAP * (STRIPES + 1)
) / STRIPES;

const RoadsideToggle = () => {
  const { beaconColor } = useBeaconContext();
  const beacon = BeaconColors[beaconColor];
  const { speed, setSpeed } = useSpeed({ initialValue: 1 });

  const durationAccordingToSpeed = 500 / speed;
  const phase = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(phase, {
          toValue: 1,
          duration: durationAccordingToSpeed,
          useNativeDriver: false,
        }),
        Animated.timing(phase, {
          toValue: 0,
          duration: durationAccordingToSpeed,
          useNativeDriver: false,
        }),
      ])
    );

    animation.start();
    return () => animation.stop();
  }, [phase, speed, durationAccordingToSpeed]);

  return (
    <View className="flex-1 bg-black">
      <View className="absolute top-0 left-0 bottom-0 right-4 items-end justify-start">
        <BackButton />
      </View>
      <View className='absolute bottom-0 right-0 items-center justify-center'>
        <SpeedSelector 
          speed={speed}
          onChange={setSpeed}
          speeds={[1, 2]}
        />
      </View>
      <View
        style={{
          flex: 1,
          flexDirection: isHorizontal ? 'row' : 'column',
          gap: GAP,
          padding: GAP,
        }}
      >
        {Array.from({ length: STRIPES }).map((_, i) => {
          const isEven = i % 2 === 0;

          const opacity = phase.interpolate({
            inputRange: [0, 1],
            outputRange: isEven ? [1, 0] : [0, 1],
          });

          return (
            <Animated.View
              key={i}
              style={{
                width: isHorizontal ? STRIPE_SIZE : '100%',
                height: isHorizontal ? '100%' : STRIPE_SIZE,
                backgroundColor: beacon.solid,
                opacity,
                borderRadius: 6,
                shadowColor: beacon.glow,
                shadowOpacity: 1,
                shadowRadius: 16,
                elevation: 16,
              }}
            />
          );
        })}
      </View>
    </View>
  );
};

export default RoadsideToggle;

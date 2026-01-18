import { useEffect, useMemo, useRef } from 'react';
import { Animated, Dimensions, Easing, View } from 'react-native';

import { BeaconColors } from '@/infraestructure/interfaces/beacon.colors';
import { useBeaconContext } from '@/presentation/context/BeaconContext';
import BackButton from '@/presentation/theme/components/BackButton';
import SpeedSelector from '@/presentation/theme/components/SpeedSelector';
import { useSpeed } from '@/presentation/theme/hooks/use-speed';

const { width, height } = Dimensions.get('window');

const GAP = 2;
const LED_SIZE = 120;

const COLS = Math.ceil(width / (LED_SIZE + GAP)) + 1;
const ROWS = Math.ceil(height / (LED_SIZE + GAP));
const TOTAL = COLS * ROWS;

const CENTER_X = (COLS - 1) / 2;
const CENTER_Y = (ROWS - 1) / 2;
const MAX_DISTANCE = Math.sqrt(
  CENTER_X * CENTER_X + CENTER_Y * CENTER_Y
);

const VialPulse = () => {
  const { beaconColor } = useBeaconContext();
  const beacon = BeaconColors[beaconColor];
  const { speed, setSpeed } = useSpeed({ initialValue: 1 });

  const durationAccordingToSpeed = 1200 / speed;

  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(progress, {
          toValue: 1,
          duration: durationAccordingToSpeed,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(progress, {
          toValue: 0,
          duration: durationAccordingToSpeed,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );

    animation.start();
    return () => animation.stop();
  }, [progress, speed, durationAccordingToSpeed]);

  const leds = useMemo(() => {
    return Array.from({ length: TOTAL }).map((_, i) => {
      const x = i % COLS;
      const y = Math.floor(i / COLS);

      const distance =
        Math.sqrt(
          Math.pow(x - CENTER_X, 2) +
          Math.pow(y - CENTER_Y, 2)
        ) / MAX_DISTANCE;

      const opacity = progress.interpolate({
        inputRange: [
          distance - 0.2,
          distance,
          distance + 0.2,
        ],
        outputRange: [0, 1, 0],
        extrapolate: 'clamp',
      });

      const scale = progress.interpolate({
        inputRange: [
          distance - 0.2,
          distance,
          distance + 0.2,
        ],
        outputRange: [0.85, 1, 0.85],
        extrapolate: 'clamp',
      });

      return (
        <Animated.View
          key={i}
          style={{
            width: LED_SIZE,
            height: LED_SIZE,
            margin: GAP / 2,
            backgroundColor: beacon.solid,
            opacity,
            transform: [{ scale }],
            shadowColor: beacon.glow,
            shadowOpacity: 1,
            shadowRadius: 20,
            elevation: 20,
          }}
        />
      );
    });
  }, [progress, beacon]);

  return (
    <View className="flex-1 bg-black">
      <View className='absolute top-0 left-0 bottom-0 right-4 items-end justify-start'>
        <BackButton />        
      </View>
      <View className='absolute bottom-0 right-0 items-center justify-center'>
        <SpeedSelector
          speed={speed}
          onChange={setSpeed}
          speeds={[1, 2, 3]}
        />
      </View>
      <View
        style={{
          flex: 1,
          flexDirection: 'row',
          flexWrap: 'wrap',
          overflow: 'hidden',
        }}
      >
        {leds}
      </View>
    </View>
  );
};

export default VialPulse;

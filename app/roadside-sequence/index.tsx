import { useEffect, useRef, useState } from 'react';
import { Animated, Dimensions, View } from 'react-native';

import { BeaconColors } from '@/infraestructure/interfaces/beacon.colors';
import { useBeaconContext } from '@/presentation/context/BeaconContext';
import BackButton from '@/presentation/theme/components/BackButton';
import PauseButton from '@/presentation/theme/components/PauseButton';
import SpeedSelector from '@/presentation/theme/components/SpeedSelector';
import { useSpeed } from '@/presentation/theme/hooks/use-speed';

const { width, height } = Dimensions.get('window');

const GAP = 2;
const STRIPES = 5;
const ON_COUNT = 3;

const IS_HORIZONTAL = width > height;

const RoadsideSequence = () => {
  const { beaconColor } = useBeaconContext();
  const beacon = BeaconColors[beaconColor];

  const { speed, setSpeed } = useSpeed({ initialValue: 1 });
  const [paused, setPaused] = useState(false);

  const phase = useRef(new Animated.Value(0)).current;
  const animationRef = useRef<Animated.CompositeAnimation | null>(null);

  const durationAccordingToSpeed = 600 / speed;

  useEffect(() => {
    animationRef.current?.stop();
    phase.stopAnimation();

    if (paused) {
      phase.setValue(0);
      return;
    }

    phase.setValue(0);

    animationRef.current = Animated.loop(
      Animated.sequence([
        Animated.delay(durationAccordingToSpeed),
        Animated.timing(phase, {
          toValue: 1,
          duration: 0,
          useNativeDriver: true,
        }),
        Animated.delay(durationAccordingToSpeed),
        Animated.timing(phase, {
          toValue: 0,
          duration: 0,
          useNativeDriver: true,
        }),
      ])
    );

    animationRef.current.start();

    return () => {
      animationRef.current?.stop();
    };
  }, [paused, speed, durationAccordingToSpeed, phase]);

  return (
    <View className="flex-1 bg-black">
      {/* Back */}
      <View className="absolute top-0 left-0 bottom-0 right-6 items-end justify-start z-10">
        <BackButton />
      </View>

      {/* Speed */}
      <View className="absolute bottom-0 right-0 items-center justify-center z-10">
        <SpeedSelector
          speed={speed}
          onChange={setSpeed}
          speeds={[1, 2]}
        />
      </View>

      {/* Pause */}
      <View className="absolute bottom-6 left-6 items-center justify-center z-10">
        <PauseButton
          onPress={() => setPaused(p => !p)}
          textContent={paused ? 'Reanudar' : 'Pausar'}
        />
      </View>

      {/* Barras */}
      <View
        style={{
          flex: 1,
          flexDirection: IS_HORIZONTAL ? 'row' : 'column',
          gap: GAP,
          padding: GAP,
        }}
      >
        {Array.from({ length: STRIPES }).map((_, i) => {
          // 🟢 PAUSADO → TODO ON, sin Animated
          if (paused) {
            return (
              <View
                key={i}
                style={{
                  flex: 1,
                  backgroundColor: beacon.solid,
                  borderRadius: 6,
                  shadowColor: beacon.glow,
                  shadowOpacity: 1,
                  shadowRadius: 14,
                  elevation: 14,
                }}
              />
            );
          }

          // ▶️ ANIMADO
          const isGroupA = i < ON_COUNT;

          const opacity = phase.interpolate({
            inputRange: [0, 1],
            outputRange: isGroupA ? [1, 0] : [0, 1],
          });

          return (
            <Animated.View
              key={i}
              style={{
                flex: 1,
                backgroundColor: beacon.solid,
                opacity,
                borderRadius: 6,
                shadowColor: beacon.glow,
                shadowOpacity: 1,
                shadowRadius: 14,
                elevation: 14,
              }}
            />
          );
        })}
      </View>
    </View>
  );
};

export default RoadsideSequence;

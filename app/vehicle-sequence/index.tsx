import { useEffect, useRef, useState } from 'react';
import { Animated, Dimensions, View } from 'react-native';

import { BeaconColors } from '@/infraestructure/interfaces/beacon.colors';
import { useBeaconContext } from '@/presentation/context/BeaconContext';
import BackButton from '@/presentation/theme/components/BackButton';
import SpeedSelector from '@/presentation/theme/components/SpeedSelector';
import { useSpeed } from '@/presentation/theme/hooks/use-speed';

const { width, height } = Dimensions.get('window');

const BLOCKS = 4;
const GAP = 2;

const isHorizontal = width > height;
const MAIN = Math.max(width, height);
const BLOCK_SIZE = (MAIN - GAP * (BLOCKS - 1)) / BLOCKS;

const VehicleSequence = () => {
  const { beaconColor } = useBeaconContext();
  const beacon = BeaconColors[beaconColor];
  const { speed, setSpeed } = useSpeed({ initialValue: 1 });

  const [step, setStep] = useState(0);

  const intervalAccordingToSpeed = 350 / speed;

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((prev) => (prev + 1) % (BLOCKS + 1));
    }, intervalAccordingToSpeed);

    return () => clearInterval(timer);
  }, [speed, intervalAccordingToSpeed]);

  const fades = useRef(
    Array.from({ length: BLOCKS }, () => new Animated.Value(0))
  ).current;

  useEffect(() => {
    fades.forEach((fade, i) => {
      const isOn = step > 0 && i < step;

      Animated.timing(fade, {
        toValue: isOn ? 1 : 0,
        duration: 120,
        useNativeDriver: true,
      }).start();
    });
  }, [step, fades]);

  return (
    <View className="flex-1 bg-black">
      <View className='absolute top-0 left-0 bottom-0 right-4 items-end justify-start'>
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
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        {fades.map((fade, i) => (
          <Animated.View
            key={i}
            style={{
              opacity: fade,
              backgroundColor: beacon.solid,
              shadowColor: beacon.glow,
              shadowOpacity: 1,
              shadowRadius: 30,
              elevation: 30,
              ...(isHorizontal
                ? {
                    width: BLOCK_SIZE,
                    height: height,
                    marginRight: i < BLOCKS - 1 ? GAP : 0,
                  }
                : {
                    height: BLOCK_SIZE,
                    width: width,
                    marginBottom: i < BLOCKS - 1 ? GAP : 0,
                  }),
            }}
          />
        ))}
      </View>
    </View>
  );
};

export default VehicleSequence;

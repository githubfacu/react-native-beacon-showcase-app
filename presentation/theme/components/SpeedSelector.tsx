import { useBeaconContext } from '@/presentation/context/BeaconContext';
import React from 'react';
import { Pressable, Text, View } from 'react-native';

interface SpeedSelectorProps {
  speed: number;
  speeds?: number[];
  onChange: (speed: number) => void;
}

const SpeedSelector = ({ speeds = [1, 2, 3, 4], speed, onChange }: SpeedSelectorProps) => {

    const { beaconColor } = useBeaconContext();

  return (
    <View className='flex-col gap-3 z-10 p-4'>
        {speeds.map((s) => (
        <View key={s}  className='rounded-lg border-2'>
            <Pressable 
                onPress={() => onChange(s)}
                className='p-2 rounded-lg border px-4 py-3 bg-black z-20'
                style={{ 
                    borderColor: beaconColor, 
                    opacity: speed === s ? 1 : 0.6
                }}
            >
                <Text style={{ fontWeight: speed === s ? 700 : 400 }} className='text-white font-medium'>
                    {s}
                </Text>
            </Pressable>
        </View>
        ))}
    </View>
  )
}

export default SpeedSelector
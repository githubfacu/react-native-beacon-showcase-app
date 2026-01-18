import { BeaconColor, BeaconColors } from '@/infraestructure/interfaces/beacon.colors';
import { Pressable, Text } from 'react-native';

type BeaconColorButtonProps = {
  labelText: string;
  color: BeaconColor;
  selected: boolean;
  onPress: () => void;
};

export const BeaconColorButton = ({
  labelText,
  color,
  selected,
  onPress,
}: BeaconColorButtonProps) => {
  const beacon = BeaconColors[color];

  return (
    <Pressable
      onPress={onPress}
      className="w-full h-full items-center justify-center rounded-md"
      style={{
        backgroundColor: beacon.solid,
        shadowColor: beacon.glow,
        shadowOpacity: selected ? 0.95 : 0.4,
        shadowRadius: selected ? 22 : 8,
        elevation: selected ? 24 : 6,
        borderWidth: selected ? 2 : 1,
        borderColor: selected ? beacon.glow : 'rgba(255,255,255,0.2)',
        transform: [{ scale: selected ? 1.03 : 1 }],
      }}
    >
      <Text
        style={{
          color: color === 'red' ? '#fff' : '#000',
          fontWeight: selected ? '600' : '500',
          letterSpacing: 0.5,
        }}
      >
        {labelText[0]}
      </Text>
    </Pressable>
  );
};

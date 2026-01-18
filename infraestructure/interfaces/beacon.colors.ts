export const BeaconColors = {
  white: {
    solid: '#FFFFFF',
    glow: '#E6F2FF',
  },
  yellow: {
    solid: '#FFD400',
    glow: '#FFE766',
  },
  red: {
    solid: '#FF1A1A',
    glow: '#FF4D4D',
  },
} as const;

export type BeaconColor = keyof typeof BeaconColors;

export const BeaconColorLabels: Record<BeaconColor, string> = {
  white: 'Blanco',
  yellow: 'Amarillo',
  red: 'Rojo',
};
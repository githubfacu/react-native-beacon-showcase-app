import { BeaconColor } from '@/infraestructure/interfaces/beacon.colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

type BeaconContextState = {
  beaconColor: BeaconColor;
  setBeaconColor: (color: BeaconColor) => void;
};

const BeaconContext = createContext<BeaconContextState | undefined>(undefined);

export const BeaconProvider = ({ children }: { children: ReactNode }) => {
  const [beaconColor, setBeaconColor] = useState<BeaconColor>('white');

  useEffect(() => {
    AsyncStorage.getItem('selected-beacon').then((color) => {
      if(!color) return
      setBeaconColor(color as BeaconColor)
    })
  }, [])

  return (
    <BeaconContext.Provider value={{ 
        beaconColor, 
        setBeaconColor: async (newColor) => {
          setBeaconColor(newColor);
          await AsyncStorage.setItem('selected-beacon', newColor);
        }
      }}>
      {children}
    </BeaconContext.Provider>
  );
};

export const useBeaconContext = () => {
  const context = useContext(BeaconContext);
  if (!context) {
    throw new Error('useBeaconContext must be used within a BeaconProvider');
  }
  return context;
};

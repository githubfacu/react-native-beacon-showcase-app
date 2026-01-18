import { useBeaconContext } from '@/presentation/context/BeaconContext';
import { Ionicons } from '@expo/vector-icons';
import { Link, useRouter } from 'expo-router';
import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThemedText } from './themed-text';

const BackButton = () => {
  const router = useRouter();
  const { beaconColor } = useBeaconContext();
  const safeArea = useSafeAreaInsets()
  
  return (
    <Link href='/' asChild
      style={{ marginTop: safeArea.top + 10 }}
    >
      <Pressable
        onPress={() => router.back()}
        className='z-10'
        accessibilityRole="button"
        accessibilityLabel="Volver"
      >
        <View className='rounded-lg border-2'>
          <View 
            className="rounded-lg border flex flex-row items-center justify-center gap-3 px-4 py-3 bg-black"
            style={{ borderColor: beaconColor }}
          >
            <Ionicons name="arrow-back" size={20} color={ 'white' } />
            <ThemedText style={{ color: 'white' }}>
                Volver
            </ThemedText>        
          </View>
        </View>

      </Pressable>    
    </Link>
  );
};

export default BackButton;

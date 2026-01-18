
import { Colors } from '@/constants/theme';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useColorScheme } from 'nativewind';
import { createContext, PropsWithChildren, useContext, useEffect, useState } from "react";

interface ThemeChangerContextType {
    currenTheme: 'light' | 'dark'
    bgColor: string;
    toggleTheme: () => void
}

const ThemeChangerContext = createContext<ThemeChangerContextType>({} as ThemeChangerContextType)

export const useThemeChangerContext = () => {
    const themeChanger = useContext(ThemeChangerContext)
    return themeChanger
}

export const ThemeChangerProvider = ({ children }: PropsWithChildren) => {
    const { colorScheme, setColorScheme } = useColorScheme()
    const [isDarkMode, setIsDarkMode] = useState(colorScheme === 'dark');

    const currentTheme = isDarkMode
    ? 'dark'
    : 'light'

    const backgroundColor = isDarkMode
    ? Colors.dark.background
    : Colors.light.background;

    useEffect(() => {
        AsyncStorage.getItem('selected-theme').then((theme) => {
        if (!theme) return;

        setIsDarkMode(theme === 'dark');
        setColorScheme(theme as 'light' | 'dark');
        });
    }, []);

    return(
        <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}> 
            <ThemeChangerContext.Provider value={{
                currenTheme: currentTheme ?? 'light',
                bgColor: backgroundColor,
                toggleTheme: async () => {
                    setIsDarkMode(!isDarkMode);
                    setColorScheme(isDarkMode ? 'light' : 'dark');
                    await AsyncStorage.setItem('selected-theme', isDarkMode ? 'light' : 'dark')
                },
            }}>
                { children }
            </ThemeChangerContext.Provider>
        </ThemeProvider>
    )
}

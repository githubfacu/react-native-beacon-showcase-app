
import { Ionicons } from '@expo/vector-icons'
import { Href, router } from 'expo-router'
import React from 'react'
import { Pressable, View } from 'react-native'
import { useThemeColor } from '../hooks/use-theme-color'
import { ThemedText } from './themed-text'

interface Props{
    title: string
    icon: keyof typeof Ionicons.glyphMap
    name: string
    isFirst?: boolean
    isLast?: boolean
}

const MenuItem = ({
    title,
    icon,
    name,
    isFirst = false,
    isLast = false
} : Props) => {
    const [routeName] = name.split('/')
    const primaryColor = useThemeColor({}, 'text')
    
  return (
    <Pressable
        className={`bg-gray-200 dark:bg-gray-800 border border-gray-500 dark:border-gray-900 border-b-0 flex-row items-center h-[55px] overflow-hidden ${isFirst ? 'rounded-t-xl' : ''} ${isLast ? 'rounded-b-xl' : ''} px-5`}
        style={{
            borderBottomWidth: isLast ? 1 : 0,
        }}
        onPress={ () => router.push(routeName as Href)}
    >
        <View className=''>
            <Ionicons name={ icon } size={ 24 } color={ primaryColor } className='m-auto'/>
        </View>
        <ThemedText className='ml-5'>
            { title }
        </ThemedText>
    </Pressable>
  )
}

export default MenuItem
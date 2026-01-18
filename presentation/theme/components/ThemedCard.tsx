import React from 'react'
import { View, ViewProps } from 'react-native'

interface Props extends ViewProps{
    className?: string
}

const ThemedCard = ({ className, children }: Props) => {
  return (
    <View
        className={`rounded-xl p-2 shadow shadow-black/5 ${className}`}
    >
        { children }
    </View>
  )
}

export default ThemedCard
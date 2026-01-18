
import React from 'react'
import { Pressable, Switch } from 'react-native'
import { ThemedText } from './themed-text'

interface Props{
    text: string
    value: boolean
    className?: string
    onValueChange: (value: boolean) => void
}

const ThemedSwitch = ({
    text,
    value,
    className,
    onValueChange
}: Props) => {
  return (
    <Pressable
        onPress={ () => onValueChange(!value)}
        className={`flex flex-row justify-between items-center px-2 ${className}`}
    >
        <ThemedText className='text-xl'>{ text }</ThemedText>
        <Switch
            onValueChange={ onValueChange }
            value={ value }
            className='scale-125'
        />
    </Pressable>

  )
}

export default ThemedSwitch
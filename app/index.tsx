import { roadsideRoutes, settingsRoutes, vehicleRoutes } from '@/constants/Routes'
import MenuItem from '@/presentation/theme/components/MenuItem'
import { ThemedView } from '@/presentation/theme/components/themed-view'

import React from 'react'
import { View } from 'react-native'

const index = () => {
  return (
    <ThemedView className='mx-4 mt-2'>
        {vehicleRoutes.map((route, index) => (
            <MenuItem
                key={route.key}
                title={route.title}
                name={route.name}
                icon={route.icon}
                isFirst={index === 0}
                isLast={index === vehicleRoutes.length - 1}
            />
        ))}
        <View className='my-3'></View>
        {roadsideRoutes.map((route, index) => (
            <MenuItem
                key={route.key}
                title={route.title}
                name={route.name}
                icon={route.icon}
                isFirst={index === 0}
                isLast={index === roadsideRoutes.length - 1}
            />
        ))}
        <View className='my-3'></View>
            {
                settingsRoutes.map((route, index) => (
                    <MenuItem 
                        key={ route.name }
                        title={ route.title }
                        name={ route.name }
                        icon={ route.icon }
                        isFirst={ index === 0}
                        isLast={ index === settingsRoutes.length -1 }
                    />
                ))
            }
    </ThemedView>
  )
}

export default index
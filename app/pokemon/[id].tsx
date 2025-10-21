import { View, Text } from 'react-native'
import React from 'react'

export default function Test({id}: {id: string}) {
  return (
    <View>
      <Text>Pokemon{id}</Text>
    </View>
  )
}
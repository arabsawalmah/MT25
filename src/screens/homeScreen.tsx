import { View, Text } from 'react-native'
import React from 'react'
import NavBar from '../components/nav/nav'
import OrderSummaryScreen from '../components/main/main'
export default function HomeScreen() {
  return (
    <View>
     <OrderSummaryScreen />
     <NavBar />
    </View>
  )
}
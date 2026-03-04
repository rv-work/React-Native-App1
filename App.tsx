import { View, Text, SafeAreaView, ScrollView } from 'react-native'
import React from 'react'
import FlatCart from './components/FlatCart'

const App = () => {
  return (
    <SafeAreaView>
      <ScrollView>
      <Text>App</Text>
      <FlatCart />
      </ScrollView>
    </SafeAreaView>
  )
}

export default App
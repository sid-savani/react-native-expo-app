import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Slot, Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'

const RootLayout = () => {
  return (
    <>
      <StatusBar value='auto' />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#001F0E' },
          headerTintColor: 'white'
        }}
      >
        <Stack.Screen name='index' />
        <Stack.Screen name='about' />
        <Stack.Screen name='contact' />
      </Stack>
    </>
  )
}

export default RootLayout

const styles = StyleSheet.create({})

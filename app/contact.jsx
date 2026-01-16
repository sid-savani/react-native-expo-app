import { StyleSheet, Text, View } from 'react-native'
import { Link } from 'expo-router'
import React from 'react'

const Contact = () => {
  return (
    <View style={styles.container}>
      <Link
        href={'/'}
        style={[
          styles.title,
          { color: 'blue', marginBottom: 40, borderBottomWidth: 2 }
        ]}
      >
        BACK HOME
      </Link>

      <Text style={styles.title}>this is Contact Page</Text>
    </View>
  )
}

export default Contact

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  title: {
    fontWeight: 'bold',
    fontSize: 30
  }
})

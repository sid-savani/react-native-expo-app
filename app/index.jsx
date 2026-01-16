import { StyleSheet, View, Text, Image } from 'react-native'
import { Link } from 'expo-router'
import React from 'react'
import Logo from '../assets/img/miau.jpg'
const home = () => {
  return (
    <View style={styles.container}>
      <Image source={Logo} />
      <Text style={styles.title}>home</Text>
      <Text style={{ fontSize: 30 }}>STUFF TRACKER APP</Text>
      <View style={styles.card}>
        <Text style={styles.title}>Hello, this is a card</Text>
      </View>
      <Link
        href='/about'
        style={[styles.title, { marginTop: 20, borderBottomWidth: 2 }]}
      >
        ABOUT US
      </Link>
      <Link
        href='/contact'
        style={[styles.title, { marginTop: 20, borderBottomWidth: 2 }]}
      >
        CONTACT US
      </Link>
    </View>
  )
}

export default home

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  title: {
    fontWeight: 'bold',
    fontSize: 30
  },
  card: {
    backgroundColor: 'blue',
    padding: 2,
    borderRadius: 5,
    boxShadow: '6px 7px black'
  }
})

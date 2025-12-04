import React from 'react'
import { View, Text, StyleSheet, SafeAreaView } from 'react-native'
import { theme } from '../constants/theme'

export default function Header({ title }) {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.wrap}>
        <Text style={styles.title}>{title}</Text>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: {
    backgroundColor: theme.palette.surface
  },
  wrap: {
    height: theme.header.height,
    justifyContent: 'flex-end',
    paddingHorizontal: 16,
    paddingBottom: 10,
    borderBottomWidth: 0.6,
    borderBottomColor: '#eee'
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: theme.palette.text
  }
})

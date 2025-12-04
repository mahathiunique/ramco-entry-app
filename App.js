import React from'react'
import { NavigationContainer } from '@react-navigation/native'
import RootNavigator from './navigation/RootNavigator'
import { AuthProvider } from './contexts/AuthContext'
import { SafeAreaProvider } from 'react-native-safe-area-context'

export default function App(){
 return(
  <AuthProvider>
   <SafeAreaProvider>
    <NavigationContainer>
     <RootNavigator/>
    </NavigationContainer>
   </SafeAreaProvider>
  </AuthProvider>
 )
}

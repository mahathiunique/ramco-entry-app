import React,{useContext} from'react'
import {View,Text,StyleSheet} from'react-native'
import Header from'../components/Header'
import PrimaryButton from'../components/PrimaryButton'
import {AuthContext} from'../contexts/AuthContext'
import {theme} from'../constants/theme'

export default function ProfileScreen(){
 const {signOut}=useContext(AuthContext)
 return(
  <View style={{flex:1,backgroundColor:theme.palette.surface}}>
   <Header title="Profile"/>
   <View style={p.container}>
    <Text style={p.label}>Company:</Text>
    <Text style={p.value}>Ramco Cements (Intern)</Text>
    <PrimaryButton style={p.logout} onPress={signOut}>Sign Out</PrimaryButton>
   </View>
  </View>
 )
}

const p=StyleSheet.create({
 container:{padding:16,alignItems:'flex-start'},
 label:{fontSize:16,fontWeight:'700',marginBottom:6},
 value:{fontSize:16,color:theme.palette.secondaryText,marginBottom:20},
 logout:{alignSelf:'stretch',backgroundColor:theme.palette.accent}
})

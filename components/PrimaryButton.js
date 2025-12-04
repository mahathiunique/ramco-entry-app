// path: components/PrimaryButton.js
import React from'react'
import {TouchableOpacity,Text,StyleSheet} from'react-native'
import {theme} from'../constants/theme'

export default function PrimaryButton({children,onPress,style,color}){
 return(
  <TouchableOpacity style={[styles.btn,style,{backgroundColor:color||theme.palette.primary}]} onPress={onPress}>
   <Text style={styles.text}>{children}</Text>
  </TouchableOpacity>
 )
}

const styles=StyleSheet.create({
 btn:{padding:12,borderRadius:theme.sizes.radius,alignItems:'center'},
 text:{color:'#fff',fontWeight:'700'}
})

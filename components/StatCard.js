import React from'react'
import {View,Text,StyleSheet} from'react-native'
import {theme} from'../constants/theme'
import {Ionicons} from'@expo/vector-icons'

export default function StatCard({label,value,icon,color}){
 return(
  <View style={st.card}>
   <View style={st.iconWrap}>
    <Ionicons name={icon||'people'} size={22} color={color||theme.palette.primary}/>
   </View>

   <Text style={st.value}>{value}</Text>

   <Text style={st.label} numberOfLines={1} ellipsizeMode="tail">{label}</Text>
  </View>
 )
}

const st=StyleSheet.create({
 card:{
  flex:1,
  alignItems:'center',
  justifyContent:'center',
  paddingVertical:12,
  paddingHorizontal:10,
  backgroundColor:theme.palette.card,
  borderRadius:12,
  marginHorizontal:6,
  minHeight:96,
  shadowColor:'#000',
  shadowOpacity:0.03,
  shadowRadius:6,
  elevation:1
 },
 iconWrap:{
  width:48,height:48,borderRadius:10,alignItems:'center',justifyContent:'center',backgroundColor:'#fff',marginBottom:8
 },
 value:{fontSize:20,fontWeight:'700',color:theme.palette.primary},
 label:{color:theme.palette.secondaryText,fontSize:13,marginTop:6,textAlign:'center'}
})

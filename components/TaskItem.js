import React from'react'
import {View,Text,TouchableOpacity,StyleSheet} from'react-native'
import {theme} from'../constants/theme'

export default function TaskItem({item,onToggle,onRemove}){
 return(
  <View style={s.item}>
   <TouchableOpacity onPress={()=>onToggle(item.id)} style={s.left}>
    <View style={[s.checkbox,item.done&&s.checked]} />
    <Text style={[s.txt,item.done&&s.done]}>{item.txt}</Text>
   </TouchableOpacity>
   <TouchableOpacity onPress={()=>onRemove(item.id)}><Text style={s.remove}>Delete</Text></TouchableOpacity>
  </View>
 )
}

const s=StyleSheet.create({
 item:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',padding:12,backgroundColor:theme.palette.card,borderRadius:10,marginBottom:10},
 left:{flexDirection:'row',alignItems:'center',flex:1},
 checkbox:{width:18,height:18,borderRadius:4,backgroundColor:'#fff',borderWidth:1,borderColor:'#ddd',marginRight:12},
 checked:{backgroundColor:theme.palette.primary,borderColor:theme.palette.primary},
 txt:{flex:1,fontSize:16,color:theme.palette.text},
 done:{textDecorationLine:'line-through',color:'#8b93a8'},
 remove:{color:theme.palette.accent,fontWeight:'600',marginLeft:12}
})

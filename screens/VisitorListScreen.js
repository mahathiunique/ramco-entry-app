import React,{useContext} from'react'
import {View,Text,FlatList,StyleSheet} from'react-native'
import {useSafeAreaInsets} from'react-native-safe-area-context'
import Header from'../components/Header'
import {AuthContext} from'../contexts/AuthContext'
import {theme} from'../constants/theme'

export default function VisitorListScreen(){
 const {entries}=useContext(AuthContext)
 const insets = useSafeAreaInsets()
 return(
  <View style={{flex:1,backgroundColor:theme.palette.surface}}>
   <Header title="Visitor Data"/>
   <FlatList
    data={entries}
    keyExtractor={i=>i.id}
    contentContainerStyle={[v.container,{paddingBottom: insets.bottom + 16}]}
    renderItem={({item})=>(
     <View style={v.card}>
      <Text style={v.type}>{item.type.toUpperCase()} — {item.date}</Text>
      <Text style={v.bold}>{item.name}{item.org?`  (${item.org})`:''}</Text>
      <Text style={v.line}>Division: {item.division||'—'}</Text>
      <Text style={v.line}>Meeting: {item.meet||'—'}</Text>
      <Text style={v.line}>In: {item.inTime||'—'}  Out: {item.outTime||'—'}</Text>
      <Text style={v.line}>Visitor sign: {item.personSignature||'—'}</Text>
      <Text style={v.line}>Receptionist: {item.receptionistSignature||'—'}</Text>
     </View>
    )}
    ListEmptyComponent={<Text style={{color:theme.palette.secondaryText,padding:16}}>No entries yet</Text>}
   />
  </View>
 )
}

const v=StyleSheet.create({
 container:{padding:16},
 card:{backgroundColor:'#fff',padding:12,borderRadius:10,marginBottom:12},
 type:{color:theme.palette.secondaryText,fontSize:12,marginBottom:6},
 bold:{fontWeight:'700',marginBottom:6},
 line:{marginBottom:4,color:theme.palette.text}
})

import React,{useContext,useState} from'react'
import {View,Text,TouchableOpacity,FlatList,StyleSheet} from'react-native'
import {useSafeAreaInsets} from'react-native-safe-area-context'
import Header from'../components/Header'
import {AuthContext} from'../contexts/AuthContext'
import dayjs from'dayjs'
import {theme} from'../constants/theme'

export default function ReportsScreen(){
 const {getEntriesByFilter}=useContext(AuthContext)
 const [mode,setMode]=useState('daily') // daily/monthly/yearly
 const today=dayjs().format('YYYY-MM-DD')
 const entries=getEntriesByFilter(mode,today)
 const insets = useSafeAreaInsets()

 return(
  <View style={{flex:1,backgroundColor:theme.palette.surface}}>
   <Header title="Ramco Visitors Register"/>
   <View style={r.container}>
    <View style={r.tabs}>
     <TouchableOpacity style={[r.tab,mode==='daily'&&r.active]} onPress={()=>setMode('daily')}><Text style={[r.tabText,mode==='daily'&&{color:'#fff'}]}>Daily</Text></TouchableOpacity>
     <TouchableOpacity style={[r.tab,mode==='monthly'&&r.active]} onPress={()=>setMode('monthly')}><Text style={[r.tabText,mode==='monthly'&&{color:'#fff'}]}>Monthly</Text></TouchableOpacity>
     <TouchableOpacity style={[r.tab,mode==='yearly'&&r.active]} onPress={()=>setMode('yearly')}><Text style={[r.tabText,mode==='yearly'&&{color:'#fff'}]}>Yearly</Text></TouchableOpacity>
    </View>

    <Text style={r.count}>Records: {entries.length}</Text>

    <FlatList
     data={entries}
     keyExtractor={i=>i.id}
     contentContainerStyle={[r.list,{paddingBottom: insets.bottom + 18}]}
     renderItem={({item})=>(
      <View style={r.card}>
       <Text style={r.row}><Text style={r.bold}>{item.type.toUpperCase()}</Text> • {item.date}</Text>
       <Text style={r.bold}>{item.name}{item.org?` (${item.org})`:''}</Text>
       <Text style={r.line}>Division: {item.division||'—'}</Text>
       <Text style={r.line}>Meet: {item.meet||'—'}</Text>
       <Text style={r.line}>In:{item.inTime||'—'} Out:{item.outTime||'—'}</Text>
      </View>
     )}
     ListEmptyComponent={<Text style={{color:theme.palette.secondaryText,padding:16}}>No records in this period</Text>}
    />
   </View>
  </View>
 )
}

const r=StyleSheet.create({
 container:{padding:16,flex:1},
 tabs:{flexDirection:'row',justifyContent:'space-between',marginBottom:12},
 tab:{flex:1,alignItems:'center',padding:10,borderRadius:8,backgroundColor:'#fff',marginRight:8},
 active:{backgroundColor:theme.palette.primary},
 tabText:{color:theme.palette.text,fontWeight:'700'},
 count:{marginBottom:8,color:theme.palette.secondaryText},
 list:{paddingTop:8},
 card:{backgroundColor:'#fff',padding:12,borderRadius:10,marginBottom:10},
 bold:{fontWeight:'700'},
 row:{marginBottom:6},
 line:{color:theme.palette.text,marginBottom:4}
})

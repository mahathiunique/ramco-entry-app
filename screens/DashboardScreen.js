import React,{useContext,useMemo} from'react'
import {View,Text,StyleSheet,TouchableOpacity,FlatList} from'react-native'
import Header from'../components/Header'
import {AuthContext} from'../contexts/AuthContext'
import {theme} from'../constants/theme'
import StatCard from'../components/StatCard'
import dayjs from'dayjs'
import {Ionicons} from'@expo/vector-icons'

function RecentItem({item}){
 const label = item.type === 'visitor'? (item.org?`${item.name} (${item.org})`:item.name) : item.name
 return(
  <View style={ds.row}>
   <View style={ds.left}>
    <View style={ds.badge}><Ionicons name={item.type==='intern'?'school':'person'} size={16} color="#fff"/></View>
   </View>
   <View style={ds.center}>
    <Text style={ds.name}>{label}</Text>
    <Text style={ds.meta}>{item.division||'—'} • In:{item.inTime||'—'} Out:{item.outTime||'—'}</Text>
   </View>
   <View style={ds.right}>
    <Text style={ds.date}>{dayjs(item.date).format('DD MMM')}</Text>
   </View>
  </View>
 )
}

export default function DashboardScreen({navigation}){
 const {entries,getCountsForDate} = useContext(AuthContext)
 const today = dayjs().format('YYYY-MM-DD')
 const counts = getCountsForDate(today)
 const recent = useMemo(()=>entries.slice(0,20),[entries])

 const ListHeader = () => (
  <View style={s.headerWrap}>
   <View style={s.statRow}>
    <StatCard label="Interns" value={counts.interns} icon="school" color={theme.palette.primary}/>
    <StatCard label="Trainees" value={counts.trainees} icon="people" color={theme.palette.primary}/>
    <StatCard label="Visitors" value={counts.visitors} icon="briefcase" color={theme.palette.primary}/>
   </View>

   <View style={s.actions}>
    <TouchableOpacity style={[s.actionBtn, s.primary]} onPress={()=>navigation.navigate('Attendance')}>
     <Ionicons name="add-circle" size={18} color="#fff"/>
     <Text style={s.actionText}>New Entry</Text>
    </TouchableOpacity>

    <TouchableOpacity style={s.actionBtn} onPress={()=>navigation.navigate('VisitorList')}>
     <Ionicons name="people" size={18} color={theme.palette.primary}/>
     <Text style={[s.actionText,{color:theme.palette.primary}]}>Visitor Data</Text>
    </TouchableOpacity>

    <TouchableOpacity style={s.actionBtn} onPress={()=>navigation.navigate('Reports')}>
     <Ionicons name="stats-chart" size={18} color={theme.palette.primary}/>
     <Text style={[s.actionText,{color:theme.palette.primary}]}>Reports</Text>
    </TouchableOpacity>
   </View>

   <View style={s.card}>
    <Text style={s.cardTitle}>Recent entries</Text>
   </View>
  </View>
 )

 return(
  <View style={{flex:1,backgroundColor:theme.palette.surface}}>
   <Header title="Dashboard"/>
   <FlatList data={recent}
     keyExtractor={i=>i.id}
     renderItem={({item})=><RecentItem item={item}/>}
     contentContainerStyle={s.container}
     ListHeaderComponent={<ListHeader/>}
     ListEmptyComponent={<View style={{padding:16}}><Text style={{color:theme.palette.secondaryText}}>No entries yet. Add a visitor or intern from Attendance.</Text></View>}
   />
  </View>
 )
}

const s=StyleSheet.create({
 container:{padding:14,paddingBottom:28},
 headerWrap:{paddingBottom:8},
 statRow:{flexDirection:'row',marginBottom:12,justifyContent:'space-between'},
 actions:{flexDirection:'row',justifyContent:'space-between',marginBottom:12},
 actionBtn:{flex:1,flexDirection:'row',alignItems:'center',justifyContent:'center',paddingVertical:10,borderRadius:10,backgroundColor:theme.palette.muted,marginRight:8},
 primary:{backgroundColor:theme.palette.primary},
 actionText:{color:'#fff',fontWeight:'700',marginLeft:8},
 card:{backgroundColor:theme.palette.card,padding:12,borderRadius:12},
 cardTitle:{fontWeight:'700',marginBottom:8}
})

const ds=StyleSheet.create({
 row:{flexDirection:'row',alignItems:'center',paddingVertical:10,borderBottomWidth:1,borderBottomColor:'#f0f0f3'},
 left:{width:44,alignItems:'center'},
 badge:{width:36,height:36,borderRadius:10,backgroundColor:theme.palette.primary,alignItems:'center',justifyContent:'center'},
 center:{flex:1,paddingRight:8},
 name:{fontWeight:'700',color:theme.palette.text},
 meta:{color:theme.palette.secondaryText,marginTop:4},
 right:{width:64,alignItems:'flex-end'},
 date:{color:theme.palette.secondaryText}
})

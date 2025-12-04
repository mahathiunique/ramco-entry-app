import React from'react'
import {View,Text,StyleSheet,TouchableOpacity} from'react-native'
import Header from'../components/Header'
import {theme} from'../constants/theme'
import PrimaryButton from'../components/PrimaryButton'

export default function AttendanceScreen({navigation}){
 return(
  <View style={{flex:1,backgroundColor:theme.palette.surface}}>
   <Header title="Attendance"/>
   <View style={st.container}>
    <Text style={st.intro}>Choose type to register</Text>
    <PrimaryButton style={st.btn} onPress={()=>navigation.navigate('InternForm')}>Intern</PrimaryButton>
    <PrimaryButton style={st.btn} onPress={()=>navigation.navigate('TraineeForm')}>Trainee</PrimaryButton>
    <PrimaryButton style={st.btn} onPress={()=>navigation.navigate('VisitorForm')}>Visitor</PrimaryButton>

    <TouchableOpacity style={st.link} onPress={()=>navigation.navigate('VisitorList')}>
     <Text style={{color:theme.palette.primary}}>View Visitor Data</Text>
    </TouchableOpacity>

    <TouchableOpacity style={st.link} onPress={()=>navigation.navigate('Reports')}>
     <Text style={{color:theme.palette.primary}}>Ramco Visitors Register (Reports)</Text>
    </TouchableOpacity>
   </View>
  </View>
 )
}

const st=StyleSheet.create({
 container:{padding:16,justifyContent:'flex-start'},
 intro:{marginBottom:12,fontWeight:'700',fontSize:16},
 btn:{marginBottom:12,backgroundColor:theme.palette.primary,paddingVertical:12,borderRadius:10},
 link:{marginTop:10,alignItems:'center'}
})

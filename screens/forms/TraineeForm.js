import React,{useState,useContext} from'react'
import {View,TextInput,ScrollView,Alert} from'react-native'
import Header from'../../components/Header'
import PrimaryButton from'../../components/PrimaryButton'
import {AuthContext} from'../../contexts/AuthContext'
import {theme} from'../../constants/theme'
import dayjs from'dayjs'

export default function TraineeForm({navigation}){
 const {addEntry}=useContext(AuthContext)
 const [name,setName]=useState('');const [division,setDivision]=useState('');const [meet,setMeet]=useState('')
 const [inTime,setInTime]=useState(dayjs().format('HH:mm'));const [outTime,setOutTime]=useState('');const [sign,setSign]=useState('');const [recSign,setRecSign]=useState('')

 const onSubmit=async()=>{
  if(!name||!division||!meet){Alert.alert('Error','Fill required fields');return}
  await addEntry({type:'trainee',name,division,meet,inTime,outTime,personSignature:sign,receptionistSignature:recSign})
  Alert.alert('Saved','Entry saved');navigation.goBack()
 }

 return(
  <View style={{flex:1,backgroundColor:theme.palette.surface}}>
   <Header title="Trainee Entry"/>
   <ScrollView contentContainerStyle={{padding:16}}>
    <TextInput style={styles.input} placeholder="Name" value={name} onChangeText={setName}/>
    <TextInput style={styles.input} placeholder="Division / Office" value={division} onChangeText={setDivision}/>
    <TextInput style={styles.input} placeholder="Meeting (To meet whom)" value={meet} onChangeText={setMeet}/>
    <TextInput style={styles.input} placeholder="In-time (HH:mm)" value={inTime} onChangeText={setInTime}/>
    <TextInput style={styles.input} placeholder="Out-time (HH:mm)" value={outTime} onChangeText={setOutTime}/>
    <TextInput style={styles.input} placeholder="Your signature / confirmation" value={sign} onChangeText={setSign}/>
    <TextInput style={styles.input} placeholder="Receptionist signature" value={recSign} onChangeText={setRecSign}/>
    <PrimaryButton onPress={onSubmit}>Save Entry</PrimaryButton>
   </ScrollView>
  </View>
 )
}

const styles={input:{borderWidth:1,borderColor:'#e6e9ef',padding:12,borderRadius:10,marginBottom:10,backgroundColor:'#fff'}}

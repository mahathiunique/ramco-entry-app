import React,{useState,useContext} from'react'
import {View,Text,TextInput,TouchableOpacity,StyleSheet,Alert} from'react-native'
import {AuthContext} from'../contexts/AuthContext'

export default function SignupScreen({navigation}){
 const {signUp}=useContext(AuthContext)
 const [name,setName]=useState('')
 const [email,setEmail]=useState('')
 const [password,setPassword]=useState('')
 const onSignup=()=>{
  const ok=signUp({name,email,password})
  if(!ok)Alert.alert('Error','Fill all fields')
 }
 return(
  <View style={styles.container}>
   <Text style={styles.title}>Create Account</Text>
   <TextInput style={styles.input} placeholder="Name" value={name} onChangeText={setName}/>
   <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address"/>
   <TextInput style={styles.input} placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry/>
   <TouchableOpacity style={styles.button} onPress={onSignup}><Text style={styles.btnText}>Sign Up</Text></TouchableOpacity>
   <View style={styles.row}>
    <Text>Already have an account? </Text>
    <TouchableOpacity onPress={()=>navigation.navigate('Login')}><Text style={styles.link}>Login</Text></TouchableOpacity>
   </View>
  </View>
 )
}

const styles=StyleSheet.create({
 container:{flex:1,justifyContent:'center',padding:20,backgroundColor:'#fff'},
 title:{fontSize:26,fontWeight:'700',marginBottom:18,alignSelf:'center'},
 input:{borderWidth:1,borderColor:'#ddd',padding:12,borderRadius:8,marginBottom:12},
 button:{backgroundColor:'#34c759',padding:12,borderRadius:8,alignItems:'center',marginTop:8},
 btnText:{color:'#fff',fontWeight:'600'},
 row:{flexDirection:'row',justifyContent:'center',marginTop:16},
 link:{color:'#007aff',fontWeight:'600'}
})

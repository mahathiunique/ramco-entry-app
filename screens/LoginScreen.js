import React,{useState,useContext} from'react'
import {View,Text,TextInput,TouchableOpacity,StyleSheet,Alert} from'react-native'
import {AuthContext} from'../contexts/AuthContext'

export default function LoginScreen({navigation}){
 const {signIn}=useContext(AuthContext)
 const [email,setEmail]=useState('')
 const [password,setPassword]=useState('')
 const onLogin=()=>{
  const ok=signIn({email,password})
  if(!ok)Alert.alert('Error','Enter email and password')
 }
 return(
  <View style={styles.container}>
   <Text style={styles.title}>Welcome Back</Text>
   <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address"/>
   <TextInput style={styles.input} placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry/>
   <TouchableOpacity style={styles.button} onPress={onLogin}><Text style={styles.btnText}>Login</Text></TouchableOpacity>
   <View style={styles.row}>
    <Text>Don't have an account? </Text>
    <TouchableOpacity onPress={()=>navigation.navigate('Signup')}><Text style={styles.link}>Sign Up</Text></TouchableOpacity>
   </View>
  </View>
 )
}

const styles=StyleSheet.create({
 container:{flex:1,justifyContent:'center',padding:20,backgroundColor:'#fff'},
 title:{fontSize:28,fontWeight:'700',marginBottom:20,alignSelf:'center'},
 input:{borderWidth:1,borderColor:'#ddd',padding:12,borderRadius:8,marginBottom:12},
 button:{backgroundColor:'#007aff',padding:12,borderRadius:8,alignItems:'center',marginTop:8},
 btnText:{color:'#fff',fontWeight:'600'},
 row:{flexDirection:'row',justifyContent:'center',marginTop:16},
 link:{color:'#007aff',fontWeight:'600'}
})

import React,{useContext} from'react'
import {createNativeStackNavigator} from'@react-navigation/native-stack'
import LoginScreen from'../screens/LoginScreen'
import SignupScreen from'../screens/SignupScreen'
import TabsNavigator from'./TabsNavigator'
import InternForm from'../screens/forms/InternForm'
import TraineeForm from'../screens/forms/TraineeForm'
import VisitorForm from'../screens/forms/VisitorForm'
import VisitorListScreen from'../screens/VisitorListScreen'
import ReportsScreen from'../screens/ReportsScreen'
import {AuthContext} from'../contexts/AuthContext'
import {ActivityIndicator,View} from'react-native'

const Stack=createNativeStackNavigator()

export default function RootNavigator(){
 const {userToken,loading}=useContext(AuthContext)
 if(loading)return(<View style={{flex:1,alignItems:'center',justifyContent:'center'}}><ActivityIndicator size="large"/></View>)
 return(
  <Stack.Navigator screenOptions={{headerShown:false}}>
   {userToken?(
    <>
     <Stack.Screen name="App" component={TabsNavigator}/>
     <Stack.Screen name="InternForm" component={InternForm}/>
     <Stack.Screen name="TraineeForm" component={TraineeForm}/>
     <Stack.Screen name="VisitorForm" component={VisitorForm}/>
     <Stack.Screen name="VisitorList" component={VisitorListScreen}/>
     <Stack.Screen name="Reports" component={ReportsScreen}/>
    </>
   ):(
    <>
     <Stack.Screen name="Login" component={LoginScreen}/>
     <Stack.Screen name="Signup" component={SignupScreen}/>
    </>
   )}
  </Stack.Navigator>
 )
}

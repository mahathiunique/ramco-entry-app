import React,{createContext,useState,useEffect} from'react'
import AsyncStorage from'@react-native-async-storage/async-storage'
import dayjs from'dayjs'

export const AuthContext=createContext({})

const ENTRIES_KEY='@entries_v1'
const TOKEN_KEY='@userToken'

export function AuthProvider({children}){
 const [userToken,setUserToken]=useState(null)
 const [loading,setLoading]=useState(true)
 const [entries,setEntries]=useState([]) // array of entry objects

 useEffect(()=>{
  const init=async()=>{
   try{
    const t=await AsyncStorage.getItem(TOKEN_KEY)
    const e=await AsyncStorage.getItem(ENTRIES_KEY)
    if(t)setUserToken(t)
    if(e)setEntries(JSON.parse(e)||[])
   }catch(err){console.warn(err)}
   setLoading(false)
  }
  init()
 },[])

 const persistEntries=async(newEntries)=>{
  setEntries(newEntries)
  try{await AsyncStorage.setItem(ENTRIES_KEY,JSON.stringify(newEntries))}catch(e){console.warn(e)}
 }

 // add entry: type:'intern'|'trainee'|'visitor'
 const addEntry=async(entry)=>{
  const id=String(Date.now())
  const date=dayjs().format('YYYY-MM-DD')
  const item={...entry,id,date}
  const copy=[item,...entries]
  await persistEntries(copy)
  return item
 }

 const getCountsForDate=(dateStr)=>{
  const e=entries.filter(x=>x.date===dateStr)
  const interns=e.filter(x=>x.type==='intern').length
  const trainees=e.filter(x=>x.type==='trainee').length
  const visitors=e.filter(x=>x.type==='visitor').length
  return {interns,trainees,visitors}
 }

 const getEntriesByFilter=(mode,dateStr)=>{ // mode: 'daily','monthly','yearly'
  if(mode==='daily')return entries.filter(x=>x.date===dateStr)
  if(mode==='monthly'){
   const prefix=dateStr.slice(0,7) // YYYY-MM
   return entries.filter(x=>x.date.slice(0,7)===prefix)
  }
  if(mode==='yearly'){
   const prefix=dateStr.slice(0,4)
   return entries.filter(x=>x.date.slice(0,4)===prefix)
  }
  return entries
 }

 // auth (same fake auth but persisting token)
 const signIn=async({email,password})=>{
  if(email&&password){
   const token='dummy-token'
   setUserToken(token)
   await AsyncStorage.setItem(TOKEN_KEY,token)
   return true
  }
  return false
 }
 const signUp=async({name,email,password})=>{
  if(name&&email&&password){
   const token='dummy-token'
   setUserToken(token)
   await AsyncStorage.setItem(TOKEN_KEY,token)
   return true
  }
  return false
 }
 const signOut=async()=>{
  setUserToken(null)
  await AsyncStorage.removeItem(TOKEN_KEY)
 }

 return(
  <AuthContext.Provider value={{
   userToken,loading,signIn,signUp,signOut,
   entries,addEntry,getCountsForDate,getEntriesByFilter
  }}>
   {children}
  </AuthContext.Provider>
 )
}

import React from'react'
import {View,Dimensions} from'react-native'
import {LineChart} from'react-native-chart-kit'
import {theme} from'../constants/theme'

const w=Dimensions.get('window').width-32

export default function ProductivityChart({data}){
 const labels=data.map(d=>d.date.slice(5)) // MM-DD
 const values=data.map(d=>d.done)
 return(
  <View style={{backgroundColor:theme.palette.surface,borderRadius:10,padding:8}}>
   <LineChart data={{labels,datasets:[{data:values}]}}
    width={w} height={220} yAxisSuffix="%" chartConfig={{
     backgroundGradientFrom:theme.palette.surface,
     backgroundGradientTo:theme.palette.surface,
     decimalPlaces:0,
     color:(opacity=1)=>`rgba(11,97,216,${opacity})`,
     labelColor:(opacity=1)=>`rgba(102,112,133,${opacity})`,
     propsForDots:{r:'4',strokeWidth:'0'}
    }} bezier style={{borderRadius:8}}/>
  </View>
 )
}

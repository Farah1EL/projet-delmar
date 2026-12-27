import React from 'react';
import { ImageBackground, Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../../components/Screen';
import { DishCard } from '../../components/DishCard';
import { dishes } from '../../data/dishes';
import { colors } from '../../constants/theme';
import { useApp } from '../../context/AppContext';

export default function HomeScreen() {
 const router=useRouter(); const {cartCount}=useApp();
 return <Screen>
  <View style={s.top}><View><Text style={s.kicker}>WELCOME TO</Text><Text style={s.brand}>DelMar</Text><Text style={s.sub}>A taste of the Mediterranean</Text></View>
   <Pressable onPress={()=>router.push('/(tabs)/menu')} style={s.cart}><Ionicons name="bag-outline" size={22} color={colors.navy}/>{cartCount>0&&<Text style={s.count}>{cartCount}</Text>}</Pressable>
  </View>
  <ImageBackground source={{uri:'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=1200'}} imageStyle={{borderRadius:22}} style={s.hero}>
   <View style={s.overlay}><Text style={s.heroSmall}>FRESH FROM THE SEA</Text><Text style={s.heroTitle}>Good food.{"\n"}Great moments.</Text><Text style={s.heroText}>Discover our Mediterranean seafood experience.</Text>
   <Pressable style={s.heroBtn} onPress={()=>router.push('/(tabs)/menu')}><Text style={s.heroBtnText}>Explore menu</Text><Ionicons name="arrow-forward" color={colors.navy} size={16}/></Pressable></View>
  </ImageBackground>
  <View style={s.sectionHead}><View><Text style={s.eyebrow}>MADE WITH LOVE</Text><Text style={s.heading}>Chef's selection</Text></View><Pressable onPress={()=>router.push('/(tabs)/menu')}><Text style={s.see}>See all  ›</Text></Pressable></View>
  {dishes.slice(0,2).map(d=><DishCard key={d.id} dish={d}/>)}
  <View style={s.infoBox}><Ionicons name="time-outline" size={22} color={colors.blue}/><View style={{flex:1}}><Text style={s.infoTitle}>Open every day</Text><Text style={s.infoText}>12:00 – 23:00 · Oujda, Morocco</Text></View></View>
 </Screen>;
}
const s=StyleSheet.create({
 top:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginBottom:20},kicker:{fontSize:10,letterSpacing:2,color:colors.blue,fontWeight:'800'},brand:{fontSize:30,fontWeight:'900',color:colors.navy,letterSpacing:1},sub:{fontSize:12,color:colors.muted},cart:{backgroundColor:'white',padding:12,borderRadius:15},count:{position:'absolute',right:4,top:2,backgroundColor:colors.orange,color:'white',fontSize:9,borderRadius:10,overflow:'hidden',paddingHorizontal:4},
 hero:{height:270,justifyContent:'flex-end',marginBottom:28,overflow:'hidden'},overlay:{backgroundColor:'rgba(3,28,45,0.58)',padding:22,borderRadius:22,height:'100%',justifyContent:'center'},heroSmall:{color:'#D8E8E8',fontSize:10,fontWeight:'800',letterSpacing:2},heroTitle:{color:'white',fontSize:31,fontWeight:'900',lineHeight:36,marginTop:8},heroText:{color:'#E5ECEE',fontSize:12,marginTop:8,maxWidth:240},heroBtn:{backgroundColor:'#F0DDBF',alignSelf:'flex-start',borderRadius:12,paddingHorizontal:15,paddingVertical:11,marginTop:17,flexDirection:'row',alignItems:'center',gap:8},heroBtnText:{color:colors.navy,fontWeight:'800',fontSize:12},
 sectionHead:{flexDirection:'row',justifyContent:'space-between',alignItems:'flex-end',marginBottom:15},eyebrow:{fontSize:9,color:colors.blue,fontWeight:'800',letterSpacing:1.5},heading:{fontSize:22,color:colors.navy,fontWeight:'900',marginTop:3},see:{color:colors.blue,fontWeight:'700',fontSize:12,paddingBottom:3},
 infoBox:{backgroundColor:'#EAF1EF',borderRadius:16,padding:16,flexDirection:'row',alignItems:'center',gap:12,marginTop:3},infoTitle:{fontWeight:'800',color:colors.navy,fontSize:13},infoText:{color:colors.muted,fontSize:11,marginTop:3}
});

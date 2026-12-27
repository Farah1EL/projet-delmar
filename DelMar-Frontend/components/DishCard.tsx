import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Dish } from '../data/dishes';
import { colors } from '../constants/theme';
import { useApp } from '../context/AppContext';
export function DishCard({dish}:{dish:Dish}) {
 const {addToCart,favorites,toggleFavorite}=useApp();
 const saved=favorites.includes(dish.id);
 return <View style={s.card}>
  <Image source={{uri:dish.image}} style={s.image}/>
  <Pressable onPress={()=>toggleFavorite(dish.id)} style={s.heart}><Ionicons name={saved?'heart':'heart-outline'} size={19} color={saved?'#D94E58':colors.navy}/></Pressable>
  <View style={s.info}>
   <View style={s.row}><Text style={s.name}>{dish.name}</Text><Text style={s.price}>{dish.price} DH</Text></View>
   <Text style={s.desc} numberOfLines={2}>{dish.description}</Text>
   <Pressable style={s.add} onPress={()=>addToCart(dish)}><Ionicons name="add" size={17} color="white"/><Text style={s.addText}>Add to cart</Text></Pressable>
  </View>
 </View>;
}
const s=StyleSheet.create({
 card:{backgroundColor:'white',borderRadius:18,overflow:'hidden',marginBottom:16,borderWidth:1,borderColor:'#EEECE6'},
 image:{width:'100%',height:145,backgroundColor:'#E5E5E5'},heart:{position:'absolute',right:12,top:12,backgroundColor:'white',borderRadius:20,padding:8},
 info:{padding:13},row:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',gap:8},name:{fontSize:16,fontWeight:'800',color:colors.ink,flex:1},price:{fontSize:14,fontWeight:'800',color:colors.blue},
 desc:{fontSize:12,color:colors.muted,marginTop:6,lineHeight:18},add:{marginTop:12,backgroundColor:colors.navy,borderRadius:10,paddingVertical:9,flexDirection:'row',justifyContent:'center',alignItems:'center',gap:5},addText:{color:'white',fontWeight:'700',fontSize:12}
});

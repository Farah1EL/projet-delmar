import React,{useState} from 'react';
import { Alert, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Screen } from '../../components/Screen';
import { colors } from '../../constants/theme';
const times=['12:00','13:00','14:00','19:00','20:00','21:00'];
export default function ReservationScreen(){
 const [name,setName]=useState('');const [phone,setPhone]=useState('');const [date,setDate]=useState('');const [time,setTime]=useState('19:00');const [guests,setGuests]=useState(2);const [note,setNote]=useState('');
 const submit=()=>{
  if(!name.trim()||!phone.trim()||!date.trim()){const msg='Please enter your name, phone number and date.';Platform.OS==='web'?alert(msg):Alert.alert('Missing information',msg);return;}
  const msg=`Thank you ${name}! Your reservation request for ${guests} guest(s) on ${date} at ${time} has been prepared.`;
  Platform.OS==='web'?alert(msg):Alert.alert('Reservation request',msg);
  setName('');setPhone('');setDate('');setNote('');
 };
 return <Screen>
  <Text style={s.eyebrow}>YOUR TABLE IS WAITING</Text><Text style={s.title}>Book a table</Text><Text style={s.sub}>Plan a lovely moment by the sea.</Text>
  <View style={s.card}>
   <Text style={s.label}>Full name</Text><TextInput style={s.field} placeholder="Your name" value={name} onChangeText={setName}/>
   <Text style={s.label}>Phone number</Text><TextInput style={s.field} placeholder="+212 ..." keyboardType="phone-pad" value={phone} onChangeText={setPhone}/>
   <Text style={s.label}>Reservation date</Text><TextInput style={s.field} placeholder="YYYY-MM-DD" value={date} onChangeText={setDate}/>
   <Text style={s.label}>Choose a time</Text><View style={s.times}>{times.map(t=><Pressable key={t} onPress={()=>setTime(t)} style={[s.time,time===t&&s.selected]}><Text style={[s.timeText,time===t&&s.selectedText]}>{t}</Text></Pressable>)}</View>
   <Text style={s.label}>Number of guests</Text><View style={s.counter}><Pressable onPress={()=>setGuests(Math.max(1,guests-1))} style={s.counterBtn}><Text style={s.counterTxt}>−</Text></Pressable><Text style={s.guestNum}>{guests} guests</Text><Pressable onPress={()=>setGuests(Math.min(12,guests+1))} style={s.counterBtn}><Text style={s.counterTxt}>+</Text></Pressable></View>
   <Text style={s.label}>Special request (optional)</Text><TextInput style={[s.field,s.note]} multiline value={note} onChangeText={setNote} placeholder="Any details we should know?"/>
   <Pressable onPress={submit} style={s.submit}><Text style={s.submitText}>Request reservation</Text></Pressable>
   <Text style={s.disclaimer}>Demo only: reservation requests are not sent to a restaurant server yet.</Text>
  </View>
 </Screen>;
}
const s=StyleSheet.create({eyebrow:{fontSize:10,color:colors.blue,fontWeight:'800',letterSpacing:1.5},title:{fontSize:29,fontWeight:'900',color:colors.navy,marginTop:4},sub:{fontSize:12,color:colors.muted,marginTop:4},card:{backgroundColor:'white',padding:17,borderRadius:18,marginTop:22,borderWidth:1,borderColor:colors.border},label:{fontSize:12,color:colors.ink,fontWeight:'800',marginTop:14,marginBottom:7},field:{height:45,borderWidth:1,borderColor:colors.border,borderRadius:10,paddingHorizontal:12,fontSize:13,color:colors.ink,backgroundColor:'#FFFEFC'},times:{flexDirection:'row',flexWrap:'wrap',gap:8},time:{paddingVertical:9,paddingHorizontal:13,borderRadius:9,borderWidth:1,borderColor:colors.border},selected:{backgroundColor:colors.navy,borderColor:colors.navy},timeText:{fontSize:11,color:colors.muted,fontWeight:'700'},selectedText:{color:'white'},counter:{flexDirection:'row',alignItems:'center',gap:17},counterBtn:{width:34,height:34,borderRadius:10,backgroundColor:'#EAF1EF',alignItems:'center',justifyContent:'center'},counterTxt:{fontSize:20,color:colors.navy,fontWeight:'700'},guestNum:{fontWeight:'800',color:colors.ink,fontSize:13},note:{height:75,textAlignVertical:'top',paddingTop:12},submit:{backgroundColor:colors.blue,alignItems:'center',padding:15,borderRadius:12,marginTop:22},submitText:{color:'white',fontWeight:'800',fontSize:13},disclaimer:{fontSize:10,color:colors.muted,textAlign:'center',marginTop:12,lineHeight:15}});

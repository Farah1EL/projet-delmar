import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
export function Screen({children}:{children:React.ReactNode}) {
 return <ScrollView style={styles.page} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}><View>{children}</View></ScrollView>;
}
const styles=StyleSheet.create({page:{flex:1,backgroundColor:'#F7F5F0'},content:{padding:20,paddingBottom:34}});

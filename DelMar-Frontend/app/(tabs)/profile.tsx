
import React from 'react';
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import { Screen } from '../../components/Screen';
import { colors } from '../../constants/theme';
import { useApp } from '../../context/AppContext';

export default function ProfileScreen() {
  const router = useRouter();
  const { cartCount, cartTotal, favorites } = useApp();

  const accountItems = [
    {
      title: 'Personal information',
      icon: 'person-outline',
      action: () =>
        Alert.alert(
          'Personal information',
          'User profile management will be available after implementing authentication.'
        ),
    },
    {
      title: 'My reservations',
      icon: 'calendar-outline',
      action: () => router.push('/(tabs)/reservation'),
    },
    {
      title: 'Order history',
      icon: 'receipt-outline',
      action: () =>
        Alert.alert(
          'Order history',
          'Order history will be available after implementing the orders feature.'
        ),
    },
    {
      title: 'Settings',
      icon: 'settings-outline',
      action: () =>
        Alert.alert(
          'Settings',
          'Application settings will be available soon.'
        ),
    },
    {
      title: 'Contact DelMar',
      icon: 'chatbubble-ellipses-outline',
      action: () =>
        Alert.alert(
          'Contact DelMar',
          'Contact functionality will be connected to the backend soon.'
        ),
    },
  ] as const;

  return (
    <Screen>
      <Text style={s.eyebrow}>YOUR DELMAR SPACE</Text>
      <Text style={s.title}>My Profile</Text>

      <View style={s.profile}>
        <View style={s.avatar}>
          <Ionicons name="person" size={31} color="white" />
        </View>
        <Text style={s.name}>Welcome, Guest</Text>
        <Text style={s.email}>
          Your dining journey starts here
        </Text>
      </View>

      <Text style={s.heading}>Your activity</Text>

      <View style={s.stats}>
        <View style={s.stat}>
          <Ionicons name="heart-outline" size={22} color={colors.blue} />
          <Text style={s.number}>{favorites.length}</Text>
          <Text style={s.caption}>Favorites</Text>
        </View>

        <View style={s.stat}>
          <Ionicons name="bag-outline" size={22} color={colors.blue} />
          <Text style={s.number}>{cartCount}</Text>
          <Text style={s.caption}>Cart items</Text>
        </View>

        <View style={s.stat}>
          <Ionicons name="cash-outline" size={22} color={colors.blue} />
          <Text style={s.number}>{cartTotal} DH</Text>
          <Text style={s.caption}>Cart total</Text>
        </View>
      </View>

      <Text style={s.heading}>Account</Text>

      {accountItems.map(item => (
        <Pressable
          key={item.title}
          style={({ pressed }) => [
            s.row,
            pressed && s.rowPressed,
          ]}
          onPress={item.action}
        >
          <View style={s.icon}>
            <Ionicons
              name={item.icon}
              size={18}
              color={colors.blue}
            />
          </View>

          <Text style={s.rowText}>{item.title}</Text>

          <Ionicons
            name="chevron-forward"
            size={17}
            color="#A1AAAE"
          />
        </Pressable>
      ))}

      <Text style={s.foot}>
        DelMar · A taste of the Mediterranean
      </Text>
    </Screen>
  );
}

const s = StyleSheet.create({
  eyebrow: {
    fontSize: 10,
    color: colors.blue,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  title: {
    fontSize: 29,
    fontWeight: '900',
    color: colors.navy,
    marginTop: 4,
  },
  profile: {
    alignItems: 'center',
    backgroundColor: colors.navy,
    borderRadius: 19,
    padding: 24,
    marginTop: 22,
  },
  avatar: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#1B7890',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  name: {
    fontSize: 18,
    color: 'white',
    fontWeight: '900',
  },
  email: {
    fontSize: 11,
    color: '#D2E0E5',
    marginTop: 5,
  },
  heading: {
    fontSize: 17,
    color: colors.navy,
    fontWeight: '900',
    marginTop: 25,
    marginBottom: 13,
  },
  stats: {
    flexDirection: 'row',
    gap: 9,
  },
  stat: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  number: {
    fontSize: 17,
    color: colors.navy,
    fontWeight: '900',
    marginTop: 7,
  },
  caption: {
    fontSize: 10,
    color: colors.muted,
    marginTop: 3,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: 12,
  },
  rowPressed: {
    opacity: 0.55,
  },
  icon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#EAF1EF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowText: {
    flex: 1,
    fontSize: 13,
    color: colors.ink,
    fontWeight: '700',
  },
  foot: {
    fontSize: 10,
    color: colors.muted,
    textAlign: 'center',
    marginTop: 28,
    marginBottom: 10,
  },
});

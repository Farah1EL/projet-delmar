
import React, { useEffect, useMemo, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../../components/Screen';
import { DishCard } from '../../components/DishCard';
import type { Dish } from '../../data/dishes';
import { getMenu } from '../../services/menuService';
import { colors } from '../../constants/theme';

export default function MenuScreen() {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  const [dishes, setDishes] = useState<Dish[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadMenu() {
      try {
        setLoading(true);
        setError('');

        const data = await getMenu();
        setDishes(data);
      } catch (err) {
        console.error('Menu loading error:', err);
        setError('Unable to load menu. Please try again.');
      } finally {
        setLoading(false);
      }
    }

    loadMenu();
  }, []);

  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(dishes.map(d => d.category))];
    return ['All', ...uniqueCategories];
  }, [dishes]);

  const filtered = useMemo(
    () =>
      dishes.filter(
        d =>
          (category === 'All' || d.category === category) &&
          d.name.toLowerCase().includes(query.toLowerCase())
      ),
    [dishes, category, query]
  );

  return (
    <Screen>
      <Text style={s.eyebrow}>EXPLORE DELMAR</Text>
      <Text style={s.title}>Our Menu</Text>
      <Text style={s.sub}>
        Fresh ingredients, Mediterranean soul.
      </Text>

      <View style={s.search}>
        <Ionicons name="search" size={19} color={colors.muted} />

        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search dishes..."
          placeholderTextColor="#9AA5AA"
          style={s.input}
        />

        {query.length > 0 && (
          <Pressable onPress={() => setQuery('')}>
            <Ionicons
              name="close-circle"
              size={18}
              color={colors.muted}
            />
          </Pressable>
        )}
      </View>

      <View style={s.chips}>
        {categories.map(c => (
          <Pressable
            key={c}
            onPress={() => setCategory(c)}
            style={[s.chip, category === c && s.active]}
          >
            <Text
              style={[
                s.chipText,
                category === c && s.activeText,
              ]}
            >
              {c}
            </Text>
          </Pressable>
        ))}
      </View>

      {loading ? (
        <Text style={s.message}>Loading menu...</Text>
      ) : error ? (
        <Text style={s.error}>{error}</Text>
      ) : (
        <>
          <Text style={s.results}>
            {filtered.length} delicious choices
          </Text>

          {filtered.length > 0 ? (
            filtered.map(d => (
              <DishCard key={d.id} dish={d} />
            ))
          ) : (
            <View style={s.empty}>
              <Text style={s.emptyText}>
                No dishes found. Try another search.
              </Text>
            </View>
          )}
        </>
      )}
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
  sub: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 4,
  },
  search: {
    marginTop: 20,
    backgroundColor: 'white',
    borderRadius: 13,
    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 9,
  },
  input: {
    flex: 1,
    color: colors.ink,
    fontSize: 13,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 17,
  },
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: colors.border,
  },
  active: {
    backgroundColor: colors.navy,
    borderColor: colors.navy,
  },
  chipText: {
    fontSize: 11,
    color: colors.muted,
    fontWeight: '700',
  },
  activeText: {
    color: 'white',
  },
  results: {
    fontSize: 12,
    color: colors.muted,
    fontWeight: '700',
    marginVertical: 15,
  },
  message: {
    color: colors.muted,
    textAlign: 'center',
    marginTop: 30,
  },
  error: {
    color: 'red',
    textAlign: 'center',
    marginTop: 30,
  },
  empty: {
    padding: 30,
    alignItems: 'center',
  },
  emptyText: {
    color: colors.muted,
    fontSize: 13,
  },
});

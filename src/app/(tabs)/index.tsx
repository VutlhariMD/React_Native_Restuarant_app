import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router'
import { CATEGORIES, MOCK_MENU } from '../data/mockMenu'
import {useAuth} from '../context/AuthContext'
export default function HomeScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredItems =
    selectedCategory === 'All'
      ? MOCK_MENU
      : MOCK_MENU.filter((item) => item.category === selectedCategory);

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>
            {user ? `Hello, ${user.name}` : 'Welcome, Guest'}
          </Text>
          <Text style={styles.subtitle}>What would you like to eat today?</Text>
        </View>
        {!user && (
          <TouchableOpacity
            style={styles.signInPill}
            onPress={() => router.push('/(auth)/login')}
          >
            <Text style={styles.signInPillText}>Sign In</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Horizontal Category Filter Tabs */}
      <View style={styles.categoryWrapper}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <TouchableOpacity
                key={category}
                onPress={() => setSelectedCategory(category)}
                style={[styles.categoryTab, active && styles.categoryTabActive]}
              >
                <Text style={[styles.categoryText, active && styles.categoryTextActive]}>
                  {category}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Food Menu Cards */}
      <FlatList
        data={filteredItems}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image_url }} style={styles.cardImage} />
            <View style={styles.cardBody}>
              <View style={styles.cardTitleRow}>
                <Text style={styles.cardTitle}>{item.name}</Text>
                <Text style={styles.cardPrice}>R{item.base_price.toFixed(2)}</Text>
              </View>
              <Text style={styles.categoryBadge}>{item.category}</Text>
              <Text style={styles.cardDescription} numberOfLines={2}>
                {item.description}
              </Text>

              <TouchableOpacity
                style={styles.viewBtn}
                onPress={() => router.push(`/item/${item.id}`)}
              >
                <Text style={styles.viewBtnText}>View & Customize</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
    backgroundColor: '#fff',
  },
  greeting: { fontSize: 22, fontWeight: 'bold', color: '#111' },
  subtitle: { fontSize: 13, color: '#666', marginTop: 2 },
  signInPill: {
    backgroundColor: '#111',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  signInPillText: { color: '#fff', fontWeight: '600', fontSize: 13 },
  categoryWrapper: {
    backgroundColor: '#fff',
    paddingVertical: 10,
    paddingLeft: 16,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  categoryTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f1f3f5',
    marginRight: 8,
  },
  categoryTabActive: { backgroundColor: '#111' },
  categoryText: { fontSize: 14, fontWeight: '600', color: '#444' },
  categoryTextActive: { color: '#fff' },
  listContent: { padding: 16 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#eee',
  },
  cardImage: { width: '100%', height: 170 },
  cardBody: { padding: 14 },
  cardTitleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardTitle: { fontSize: 17, fontWeight: 'bold', flex: 1, marginRight: 8 },
  cardPrice: { fontSize: 16, fontWeight: '700', color: '#16a34a' },
  categoryBadge: { fontSize: 12, color: '#888', marginTop: 2, marginBottom: 6 },
  cardDescription: { fontSize: 14, color: '#555', lineHeight: 20, marginBottom: 12 },
  viewBtn: {
    backgroundColor: '#111',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  viewBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
});

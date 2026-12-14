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
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { CATEGORIES, MOCK_MENU } from '../data/mockMenu';
import { useAuth } from '../context/AuthContext';
import { COLORS, FONTS } from '../../constants/theme';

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
      {/* Top Bar */}
      <View style={styles.topBar}>
        <View>
          <Text style={styles.greeting}>
            {user ? `Hi, ${user.name}` : 'SereneBite'}
          </Text>
          <Text style={styles.subtitle}>Good Food. Good Mood.</Text>
        </View>

        <View style={styles.topActions}>
          {!user && (
            <TouchableOpacity
              style={styles.signInBtn}
              onPress={() => router.push('/(auth)/login')}
            >
              <Text style={styles.signInBtnText}>Sign In</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity style={styles.cartIconBtn}>
            <Ionicons name="cart-outline" size={24} color={COLORS.darkEspresso} />
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={filteredItems}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            {/* Dark Espresso Hero Banner */}
            <View style={styles.heroBanner}>
              <View style={styles.heroTextCol}>
                <Text style={styles.heroTitle}>
                  Delicious Food{'\n'}Delivered to You!
                </Text>
                <TouchableOpacity
                  style={styles.heroBtn}
                  onPress={() => setSelectedCategory('Burgers')}
                >
                  <Text style={styles.heroBtnText}>Order Now →</Text>
                </TouchableOpacity>
              </View>
              <Image
                source={{
                  uri: 'https://unsplash.com',
                }}
                style={styles.heroImage}
              />
            </View>

            {/* Category Filter Pills */}
            <Text style={styles.sectionTitle}>Categories</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.categoryScroll}
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <TouchableOpacity
                    key={category}
                    onPress={() => setSelectedCategory(category)}
                    style={[styles.categoryPill, active && styles.categoryPillActive]}
                  >
                    <Text
                      style={[
                        styles.categoryPillText,
                        active && styles.categoryPillTextActive,
                      ]}
                    >
                      {category}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            <Text style={styles.sectionTitle}>
              {selectedCategory === 'All' ? 'Popular Dishes' : selectedCategory}
            </Text>
          </>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image_url }} style={styles.cardImage} />
            <View style={styles.cardBody}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>{item.name}</Text>
                <Text style={styles.cardPrice}>R{item.base_price.toFixed(2)}</Text>
              </View>
              <Text style={styles.cardCategory}>{item.category}</Text>
              <Text style={styles.cardDescription} numberOfLines={2}>
                {item.description}
              </Text>

              <TouchableOpacity style={styles.customizeBtn}>
                <Text style={styles.customizeBtnText}>View & Customize</Text>
                <Ionicons name="add-circle" size={20} color={COLORS.surfaceWhite} />
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.creamBackground,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: COLORS.creamBackground,
  },
  greeting: {
    fontSize: 22,
    fontFamily: FONTS.bold,
    color: COLORS.darkEspresso,
  },
  subtitle: {
    fontSize: 12,
    fontFamily: FONTS.regular,
    color: COLORS.mutedBrown,
  },
  topActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  signInBtn: {
    backgroundColor: COLORS.primaryOrange,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
  },
  signInBtnText: {
    color: COLORS.surfaceWhite,
    fontFamily: FONTS.bold,
    fontSize: 13,
  },
  cartIconBtn: {
    padding: 4,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  heroBanner: {
    backgroundColor: COLORS.darkEspresso,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  heroTextCol: {
    flex: 1,
    paddingRight: 10,
  },
  heroTitle: {
    color: COLORS.surfaceWhite,
    fontSize: 18,
    fontFamily: FONTS.bold,
    lineHeight: 25,
    marginBottom: 12,
  },
  heroBtn: {
    backgroundColor: COLORS.primaryOrange,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  heroBtnText: {
    color: COLORS.surfaceWhite,
    fontFamily: FONTS.bold,
    fontSize: 13,
  },
  heroImage: {
    width: 105,
    height: 105,
    borderRadius: 12,
  },
  sectionTitle: {
    fontSize: 17,
    fontFamily: FONTS.bold,
    color: COLORS.darkEspresso,
    marginBottom: 10,
  },
  categoryScroll: {
    marginBottom: 18,
  },
  categoryPill: {
    backgroundColor: COLORS.surfaceWhite,
    borderWidth: 1,
    borderColor: COLORS.borderWarm,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  categoryPillActive: {
    backgroundColor: COLORS.primaryOrange,
    borderColor: COLORS.primaryOrange,
  },
  categoryPillText: {
    fontSize: 13,
    fontFamily: FONTS.semiBold,
    color: COLORS.darkEspresso,
  },
  categoryPillTextActive: {
    color: COLORS.surfaceWhite,
  },
  card: {
    backgroundColor: COLORS.surfaceWhite,
    borderRadius: 14,
    marginBottom: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.borderWarm,
  },
  cardImage: {
    width: '100%',
    height: 165,
  },
  cardBody: {
    padding: 14,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 17,
    fontFamily: FONTS.bold,
    color: COLORS.darkEspresso,
    flex: 1,
    marginRight: 8,
  },
  cardPrice: {
    fontSize: 16,
    fontFamily: FONTS.bold,
    color: COLORS.primaryOrange,
  },
  cardCategory: {
    fontSize: 12,
    fontFamily: FONTS.medium,
    color: COLORS.mutedBrown,
    marginTop: 2,
    marginBottom: 6,
  },
  cardDescription: {
    fontSize: 13,
    fontFamily: FONTS.regular,
    color: COLORS.mutedBrown,
    lineHeight: 19,
    marginBottom: 12,
  },
  customizeBtn: {
    backgroundColor: COLORS.primaryOrange,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 11,
    borderRadius: 10,
  },
  customizeBtnText: {
    color: COLORS.surfaceWhite,
    fontFamily: FONTS.bold,
    fontSize: 14,
  },
});

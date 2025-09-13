import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../src/constants/Colors';
import { useRouter } from 'expo-router';
import { useAuth } from '../../src/contexts/AuthContext';

interface IProduct {
  id: number;
  name: string;
  price: string;
  volume: string;
  category: string;
}

export default function OrdersScreen() {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState('전체');
  const [searchQuery, setSearchQuery] = useState('');
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    if (!isAuthenticated) {
      Alert.alert(
        '로그인 필요',
        '주문하기 위해서는 로그인이 필요합니다.',
        [
          { text: '취소', onPress: () => router.push('/(tabs)/') },
          { text: '로그인', onPress: () => router.push('/(auth)/login') },
        ]
      );
    }
  }, [isAuthenticated]);

  const categories = ['전체', '대두유', '카놀라유', '팜유', '올리브유', '기타'];

  const products: IProduct[] = [
    { id: 1, name: '프리미엄 대두유', price: '45,000', volume: '18L', category: '대두유' },
    { id: 2, name: '일반 대두유', price: '40,000', volume: '18L', category: '대두유' },
    { id: 3, name: '카놀라유 프리미엄', price: '38,000', volume: '18L', category: '카놀라유' },
    { id: 4, name: '카놀라유 일반', price: '35,000', volume: '18L', category: '카놀라유' },
    { id: 5, name: '팜올레인', price: '35,000', volume: '18L', category: '팜유' },
    { id: 6, name: '쇼트닝', price: '42,000', volume: '16kg', category: '팜유' },
    { id: 7, name: '엑스트라버진 올리브유', price: '120,000', volume: '5L', category: '올리브유' },
    { id: 8, name: '퓨어 올리브유', price: '80,000', volume: '5L', category: '올리브유' },
  ];

  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === '전체' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (product: IProduct) => {
    setCartCount(cartCount + 1);
    Alert.alert('장바구니 추가', `${product.name}이(가) 장바구니에 추가되었습니다.`);
  };

  if (!isAuthenticated) {
    return (
      <View style={styles.loginRequired}>
        <Ionicons name="lock-closed" size={80} color={Colors.text.disabled} />
        <Text style={styles.loginRequiredText}>로그인이 필요한 서비스입니다</Text>
        <TouchableOpacity
          style={styles.loginButton}
          onPress={() => router.push('/(auth)/login')}
        >
          <Text style={styles.loginButtonText}>로그인하기</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* 검색 바 */}
      <View style={styles.searchBar}>
        <Ionicons name="search" size={20} color={Colors.text.secondary} />
        <TextInput
          style={styles.searchInput}
          placeholder="상품 검색..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* 카테고리 필터 */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryContainer}
      >
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryChip,
              selectedCategory === category && styles.categoryChipActive,
            ]}
            onPress={() => setSelectedCategory(category)}
          >
            <Text
              style={[
                styles.categoryChipText,
                selectedCategory === category && styles.categoryChipTextActive,
              ]}
            >
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* 상품 목록 */}
      <ScrollView style={styles.productList} showsVerticalScrollIndicator={false}>
        {filteredProducts.map((product) => (
          <View key={product.id} style={styles.productCard}>
            <View style={styles.productIcon}>
              <Text style={styles.productEmoji}>🛢️</Text>
            </View>
            <View style={styles.productInfo}>
              <Text style={styles.productName}>{product.name}</Text>
              <Text style={styles.productVolume}>{product.volume}</Text>
              <Text style={styles.productPrice}>₩{product.price}</Text>
            </View>
            <TouchableOpacity
              style={styles.addButton}
              onPress={() => handleAddToCart(product)}
            >
              <Ionicons name="add-circle" size={32} color={Colors.primary} />
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>

      {/* 장바구니 플로팅 버튼 */}
      {cartCount > 0 && (
        <TouchableOpacity style={styles.cartFloatingButton}>
          <Ionicons name="cart" size={24} color={Colors.text.white} />
          <View style={styles.cartBadge}>
            <Text style={styles.cartBadgeText}>{cartCount}</Text>
          </View>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  loginRequired: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
  loginRequiredText: {
    fontSize: 16,
    color: Colors.text.secondary,
    marginTop: 20,
    marginBottom: 30,
  },
  loginButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8,
  },
  loginButtonText: {
    color: Colors.text.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    margin: 15,
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 10,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: Colors.text.primary,
  },
  categoryContainer: {
    paddingHorizontal: 15,
    marginBottom: 10,
    maxHeight: 50,
  },
  categoryChip: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    backgroundColor: Colors.surface,
    borderRadius: 20,
    marginRight: 10,
  },
  categoryChipActive: {
    backgroundColor: Colors.primary,
  },
  categoryChipText: {
    fontSize: 14,
    color: Colors.text.secondary,
  },
  categoryChipTextActive: {
    color: Colors.text.white,
    fontWeight: 'bold',
  },
  productList: {
    flex: 1,
    paddingHorizontal: 15,
  },
  productCard: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    alignItems: 'center',
  },
  productIcon: {
    width: 60,
    height: 60,
    backgroundColor: Colors.background,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  productEmoji: {
    fontSize: 30,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: 4,
  },
  productVolume: {
    fontSize: 14,
    color: Colors.text.secondary,
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  addButton: {
    padding: 5,
  },
  cartFloatingButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 60,
    height: 60,
    backgroundColor: Colors.secondary,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  cartBadge: {
    position: 'absolute',
    top: 5,
    right: 5,
    backgroundColor: Colors.error,
    borderRadius: 10,
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartBadgeText: {
    color: Colors.text.white,
    fontSize: 12,
    fontWeight: 'bold',
  },
});
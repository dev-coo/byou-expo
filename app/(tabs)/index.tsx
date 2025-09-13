import React from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../src/constants/Colors';
import { useRouter } from 'expo-router';
import { useAuth } from '../../src/contexts/AuthContext';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const router = useRouter();
  const { isAuthenticated, user } = useAuth();

  const handleQuickOrder = () => {
    if (!isAuthenticated) {
      router.push('/(auth)/login');
    } else {
      router.push('/(tabs)/orders');
    }
  };

  const franchises = [
    { id: 1, name: '노랑통닭', icon: '🍗', color: '#FFE082' },
    { id: 2, name: '쌀통닭', icon: '🌾', color: '#C5E1A5' },
    { id: 3, name: '정상카츠', icon: '🍖', color: '#FFCCBC' },
  ];

  const popularProducts = [
    { id: 1, name: '프리미엄 대두유 18L', price: '45,000원', image: '🛢️' },
    { id: 2, name: '카놀라유 18L', price: '38,000원', image: '🛢️' },
    { id: 3, name: '팜올레인 18L', price: '35,000원', image: '🛢️' },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* 환영 배너 */}
      <View style={styles.banner}>
        <Image
          source={require('../../ico-byou.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.bannerTitle}>
          {isAuthenticated ? `안녕하세요, ${user?.name}님!` : 'B2B 식용유 주문의 새로운 기준'}
        </Text>
        <Text style={styles.bannerSubtitle}>
          간편하고 빠른 원클릭 주문 시스템
        </Text>
      </View>

      {/* 빠른 주문 버튼 */}
      <TouchableOpacity style={styles.quickOrderButton} onPress={handleQuickOrder}>
        <Ionicons name="flash" size={24} color={Colors.text.white} />
        <Text style={styles.quickOrderText}>빠른 주문하기</Text>
        <Ionicons name="chevron-forward" size={24} color={Colors.text.white} />
      </TouchableOpacity>

      {/* 프랜차이즈 카테고리 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>프랜차이즈별 상품</Text>
        <View style={styles.franchiseGrid}>
          {franchises.map((franchise) => (
            <TouchableOpacity
              key={franchise.id}
              style={[styles.franchiseCard, { backgroundColor: franchise.color }]}
              onPress={handleQuickOrder}
            >
              <Text style={styles.franchiseIcon}>{franchise.icon}</Text>
              <Text style={styles.franchiseName}>{franchise.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* 인기 상품 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>인기 상품</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {popularProducts.map((product) => (
            <TouchableOpacity
              key={product.id}
              style={styles.productCard}
              onPress={handleQuickOrder}
            >
              <View style={styles.productImage}>
                <Text style={styles.productEmoji}>{product.image}</Text>
              </View>
              <Text style={styles.productName}>{product.name}</Text>
              <Text style={styles.productPrice}>{product.price}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* 서비스 특징 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>왜 BYOU인가?</Text>
        <View style={styles.featureList}>
          <View style={styles.featureItem}>
            <Ionicons name="checkmark-circle" size={24} color={Colors.success} />
            <Text style={styles.featureText}>프랜차이즈 문제 시에도 안정적 공급</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="time" size={24} color={Colors.primary} />
            <Text style={styles.featureText}>30초 만에 완료되는 원터치 재주문</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="business" size={24} color={Colors.info} />
            <Text style={styles.featureText}>최대 5개 매장 통합 관리</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="cash" size={24} color={Colors.warning} />
            <Text style={styles.featureText}>B2B 특별 할인가 제공</Text>
          </View>
        </View>
      </View>

      {!isAuthenticated && (
        <TouchableOpacity
          style={styles.loginPrompt}
          onPress={() => router.push('/(auth)/login')}
        >
          <Text style={styles.loginPromptText}>
            로그인하고 더 많은 혜택을 받아보세요
          </Text>
          <Ionicons name="arrow-forward" size={20} color={Colors.primary} />
        </TouchableOpacity>
      )}

      <View style={styles.footer} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  banner: {
    backgroundColor: Colors.primary,
    padding: 20,
    paddingTop: 40,
    alignItems: 'center',
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: 10,
  },
  bannerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text.white,
    marginBottom: 5,
    textAlign: 'center',
  },
  bannerSubtitle: {
    fontSize: 14,
    color: Colors.text.white,
    opacity: 0.9,
    textAlign: 'center',
  },
  quickOrderButton: {
    flexDirection: 'row',
    backgroundColor: Colors.secondary,
    margin: 20,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  quickOrderText: {
    flex: 1,
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text.white,
    marginLeft: 10,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: 15,
  },
  franchiseGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  franchiseCard: {
    width: (width - 60) / 3,
    aspectRatio: 1,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  },
  franchiseIcon: {
    fontSize: 36,
    marginBottom: 5,
  },
  franchiseName: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.text.primary,
    textAlign: 'center',
  },
  productCard: {
    width: 140,
    backgroundColor: Colors.surface,
    borderRadius: 10,
    padding: 15,
    marginRight: 10,
  },
  productImage: {
    width: '100%',
    height: 80,
    backgroundColor: Colors.background,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  productEmoji: {
    fontSize: 40,
  },
  productName: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.text.primary,
    marginBottom: 5,
  },
  productPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  featureList: {
    gap: 15,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  featureText: {
    flex: 1,
    fontSize: 14,
    color: Colors.text.secondary,
  },
  loginPrompt: {
    flexDirection: 'row',
    backgroundColor: Colors.primaryLight,
    margin: 20,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginPromptText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text.primary,
    marginRight: 5,
  },
  footer: {
    height: 20,
  },
});
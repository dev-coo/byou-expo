import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors } from '../src/constants/Colors';

const mockPromotions = [
  {
    id: '1',
    title: '신년 특별 할인',
    description: '1월 한정 최대 20% 할인',
    imageUrl: 'https://via.placeholder.com/350x200/FFC107/FFFFFF?text=20%25+OFF',
    validUntil: '2024-01-31',
  },
  {
    id: '2',
    title: '대량 구매 혜택',
    description: '100만원 이상 구매 시 추가 5% 할인',
    imageUrl: 'https://via.placeholder.com/350x200/4CAF50/FFFFFF?text=Volume+Discount',
    validUntil: '2024-02-29',
  },
  {
    id: '3',
    title: '신규 고객 이벤트',
    description: '첫 주문 10% 할인 쿠폰',
    imageUrl: 'https://via.placeholder.com/350x200/2196F3/FFFFFF?text=Welcome',
    validUntil: '2024-03-31',
  },
];

export default function PromotionsScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color={Colors.text.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>프로모션</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {mockPromotions.map((promotion, index) => (
          <TouchableOpacity
            key={promotion.id}
            style={[
              styles.promotionCard,
              index === 0 && styles.firstCard
            ]}
            activeOpacity={0.9}
          >
            <Image
              source={{ uri: promotion.imageUrl }}
              style={styles.promotionImage}
              resizeMode="cover"
            />
            <View style={styles.promotionInfo}>
              <Text style={styles.promotionTitle}>{promotion.title}</Text>
              <Text style={styles.promotionDescription}>
                {promotion.description}
              </Text>
              <View style={styles.validityContainer}>
                <Ionicons
                  name="calendar-outline"
                  size={14}
                  color={Colors.text.secondary}
                />
                <Text style={styles.validityText}>
                  {promotion.validUntil}까지
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}

        {mockPromotions.length === 0 && (
          <View style={styles.emptyContainer}>
            <Ionicons
              name="gift-outline"
              size={64}
              color={Colors.text.disabled}
            />
            <Text style={styles.emptyText}>진행 중인 프로모션이 없습니다</Text>
          </View>
        )}

        <View style={styles.footer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.surface,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.background,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text.primary,
  },
  headerSpacer: {
    width: 32,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  promotionCard: {
    backgroundColor: Colors.background,
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  firstCard: {
    marginTop: 4,
  },
  promotionImage: {
    width: '100%',
    height: 200,
    backgroundColor: Colors.surface,
  },
  promotionInfo: {
    padding: 16,
  },
  promotionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: 8,
  },
  promotionDescription: {
    fontSize: 14,
    color: Colors.text.secondary,
    marginBottom: 12,
    lineHeight: 20,
  },
  validityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  validityText: {
    fontSize: 12,
    color: Colors.text.secondary,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 16,
    color: Colors.text.disabled,
    marginTop: 16,
  },
  footer: {
    height: 20,
  },
});
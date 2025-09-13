import React, { useEffect, useState } from 'react';
import {
  ScrollView,
  View,
  StyleSheet,
  RefreshControl,
} from 'react-native';
import { Colors } from '../../src/constants/Colors';
import { useAuth } from '../../src/contexts/AuthContext';
import { useOrderStore } from '../../src/stores/orderStore';
import OrderStatusSection from '../../src/components/home/OrderStatusSection';
import NoticeSection, { SkeletonNoticeSection } from '../../src/components/home/NoticeSection';
import BannerSection, { SkeletonBannerSection } from '../../src/components/home/BannerSection';

export default function HomeScreen() {
  const { isAuthenticated, login } = useAuth();
  const { initializeMockData } = useOrderStore();
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    // Mock 데이터 초기화
    initializeMockData();

    // 로딩 시뮬레이션
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    // 임시 로그인 처리 (개발용)
    setTimeout(() => {
      if (!isAuthenticated) {
        login({
          id: '1',
          name: '김사장',
          email: 'kim@byou.com',
          stores: ['강남점', '역삼점']
        });
      }
    }, 2000);
  }, []);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    // 데이터 새로고침 시뮬레이션
    setTimeout(() => {
      setRefreshing(false);
    }, 1500);
  }, []);

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          colors={[Colors.primary]}
          tintColor={Colors.primary}
        />
      }
    >
      <View style={styles.content}>
        {/* 주문 상태 섹션 */}
        <OrderStatusSection />

        {/* 공지사항 섹션 */}
        {isLoading ? <SkeletonNoticeSection /> : <NoticeSection />}

        {/* 광고 배너 섹션 */}
        {isLoading ? <SkeletonBannerSection /> : <BannerSection />}
      </View>

      <View style={styles.footer} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.surface,
  },
  content: {
    paddingVertical: 10,
  },
  footer: {
    height: 20,
  },
});
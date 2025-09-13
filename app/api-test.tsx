import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../src/constants/Colors';
import {
  apiClient,
  authService,
  noticeService,
  promotionService,
  orderService,
} from '../src/api/services';
import tokenManager from '../src/utils/tokenManager';
import SocialLoginButtons from '../src/components/auth/SocialLoginButtons';

export default function ApiTestScreen() {
  const router = useRouter();
  const [token, setToken] = useState('');
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<any>(null);
  const [activeSection, setActiveSection] = useState<string>('');

  // JWT 토큰 설정
  const handleSetToken = async () => {
    if (!token.trim()) {
      Alert.alert('오류', 'JWT 토큰을 입력해주세요.');
      return;
    }

    try {
      apiClient.setAuthToken(token);
      await tokenManager.saveToken(token);
      Alert.alert('성공', '토큰이 설정되었습니다.');
    } catch (error) {
      Alert.alert('오류', '토큰 설정 실패');
    }
  };

  // API 호출 헬퍼 함수
  const callApi = async (apiFunc: () => Promise<any>, section: string) => {
    setLoading(true);
    setActiveSection(section);
    setResponse(null);

    try {
      const result = await apiFunc();
      setResponse(result);
    } catch (error: any) {
      setResponse({
        error: true,
        message: error.message || 'API 호출 실패',
        details: error.response?.data || error,
      });
    } finally {
      setLoading(false);
    }
  };

  // 소셜 로그인 성공 핸들러
  const handleSocialLoginSuccess = (token: string, provider: string) => {
    setToken(token);
    setResponse({
      success: true,
      provider,
      token: token.substring(0, 50) + '...',
      message: `${provider} 로그인 성공!`,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={Colors.text.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>API 테스트</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* JWT 토큰 설정 섹션 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🔐 JWT 토큰 설정</Text>
          <TextInput
            style={styles.input}
            placeholder="JWT 토큰 입력..."
            value={token}
            onChangeText={setToken}
            multiline
            numberOfLines={3}
          />
          <TouchableOpacity style={styles.button} onPress={handleSetToken}>
            <Text style={styles.buttonText}>토큰 설정</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.secondaryButton]}
            onPress={async () => {
              await tokenManager.debugTokenInfo();
              Alert.alert('디버그', '콘솔에서 토큰 정보를 확인하세요.');
            }}
          >
            <Text style={styles.buttonText}>토큰 디버그 정보</Text>
          </TouchableOpacity>
        </View>

        {/* CORS 프록시 설정 섹션 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🌐 CORS 프록시 설정</Text>
          <Text style={styles.infoText}>
            프록시 상태: {apiClient.isProxyEnabled() ? '✅ 활성화' : '❌ 비활성화'}
          </Text>
          <TouchableOpacity
            style={[
              styles.button,
              apiClient.isProxyEnabled() ? styles.dangerButton : styles.successButton,
            ]}
            onPress={() => {
              if (apiClient.isProxyEnabled()) {
                apiClient.disableProxy();
              } else {
                apiClient.enableProxy();
              }
              setResponse({ message: `프록시 ${apiClient.isProxyEnabled() ? '활성화' : '비활성화'}됨` });
            }}
          >
            <Text style={styles.buttonText}>
              {apiClient.isProxyEnabled() ? 'CORS 프록시 비활성화' : 'CORS 프록시 활성화'}
            </Text>
          </TouchableOpacity>
          <Text style={styles.helpText}>
            * CORS 에러 발생 시 프록시를 활성화하세요
          </Text>
        </View>

        {/* 소셜 로그인 섹션 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🔗 소셜 로그인</Text>
          <SocialLoginButtons
            onLoginSuccess={handleSocialLoginSuccess}
            onLoginError={(error) => {
              setResponse({
                error: true,
                message: '소셜 로그인 실패',
                details: error,
              });
            }}
          />
        </View>

        {/* 인증 API 섹션 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>👤 인증 API</Text>
          <TouchableOpacity
            style={styles.button}
            onPress={() => callApi(() => authService.ping(), 'ping')}
          >
            <Text style={styles.buttonText}>서버 연결 테스트 (Ping)</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.button}
            onPress={() => callApi(() => authService.checkLogin(), 'auth-check')}
          >
            <Text style={styles.buttonText}>로그인 상태 확인</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.dangerButton]}
            onPress={() =>
              callApi(async () => {
                await authService.logout();
                await tokenManager.clearAll();
                setToken('');
                return { message: '로그아웃 완료' };
              }, 'auth-logout')
            }
          >
            <Text style={styles.buttonText}>로그아웃</Text>
          </TouchableOpacity>
        </View>

        {/* 공지사항 API 섹션 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📢 공지사항 API</Text>
          <TouchableOpacity
            style={styles.button}
            onPress={() => callApi(() => noticeService.getNotices(), 'notices-all')}
          >
            <Text style={styles.buttonText}>전체 공지사항 조회</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.button}
            onPress={() => callApi(() => noticeService.getLatestNotices(3), 'notices-latest')}
          >
            <Text style={styles.buttonText}>최신 공지사항 3개</Text>
          </TouchableOpacity>
        </View>

        {/* 프로모션 API 섹션 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🎯 프로모션 API</Text>
          <TouchableOpacity
            style={styles.button}
            onPress={() => callApi(() => promotionService.getPromotions(), 'promotions-all')}
          >
            <Text style={styles.buttonText}>전체 프로모션 조회</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.button}
            onPress={() =>
              callApi(() => promotionService.getActivePromotions(), 'promotions-active')
            }
          >
            <Text style={styles.buttonText}>활성 프로모션 조회</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.button}
            onPress={() => callApi(() => promotionService.getMainBanner(), 'promotions-banner')}
          >
            <Text style={styles.buttonText}>메인 배너 조회</Text>
          </TouchableOpacity>
        </View>

        {/* 주문 API 섹션 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📦 주문 API</Text>
          <TouchableOpacity
            style={styles.button}
            onPress={() => callApi(() => orderService.getOrders(), 'orders-all')}
          >
            <Text style={styles.buttonText}>주문 목록 조회</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.button}
            onPress={() => callApi(() => orderService.getOrderSummary(), 'orders-summary')}
          >
            <Text style={styles.buttonText}>주문 요약 조회</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.button}
            onPress={() => callApi(() => orderService.getActiveOrders(), 'orders-active')}
          >
            <Text style={styles.buttonText}>진행중 주문 조회</Text>
          </TouchableOpacity>
        </View>

        {/* 응답 표시 섹션 */}
        {(loading || response) && (
          <View style={styles.responseSection}>
            <Text style={styles.sectionTitle}>
              📋 응답 결과 {activeSection && `(${activeSection})`}
            </Text>
            {loading ? (
              <ActivityIndicator size="large" color={Colors.primary} />
            ) : (
              <ScrollView style={styles.responseBox} horizontal>
                <Text style={styles.responseText}>
                  {JSON.stringify(response, null, 2)}
                </Text>
              </ScrollView>
            )}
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
  section: {
    backgroundColor: Colors.background,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    color: Colors.text.primary,
    marginBottom: 12,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  button: {
    backgroundColor: Colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 8,
  },
  secondaryButton: {
    backgroundColor: Colors.text.secondary,
  },
  dangerButton: {
    backgroundColor: '#FF5252',
  },
  successButton: {
    backgroundColor: '#4CAF50',
  },
  buttonText: {
    color: Colors.background,
    fontSize: 14,
    fontWeight: '600',
  },
  responseSection: {
    backgroundColor: Colors.background,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  responseBox: {
    backgroundColor: Colors.surface,
    borderRadius: 8,
    padding: 12,
    maxHeight: 300,
  },
  responseText: {
    fontSize: 12,
    color: Colors.text.primary,
    fontFamily: 'monospace',
  },
  infoText: {
    fontSize: 14,
    color: Colors.text.primary,
    marginBottom: 12,
  },
  helpText: {
    fontSize: 12,
    color: Colors.text.secondary,
    marginTop: 8,
    fontStyle: 'italic',
  },
  footer: {
    height: 20,
  },
});
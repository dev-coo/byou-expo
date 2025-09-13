import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../src/constants/Colors';
import { useRouter } from 'expo-router';
import { useAuth } from '../../src/contexts/AuthContext';

export default function LoginScreen() {
  const router = useRouter();
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const handleSocialLogin = async (provider: string) => {
    setIsLoading(true);

    // 실제 소셜 로그인 구현 전 임시 처리
    setTimeout(() => {
      const mockUser = {
        id: '1',
        name: '김사장',
        email: 'kim@byou.com',
        stores: ['강남점', '역삼점'],
      };

      login(mockUser);
      setIsLoading(false);
      Alert.alert('로그인 성공', `${provider}로 로그인되었습니다.`, [
        { text: '확인', onPress: () => router.push('/(tabs)/') },
      ]);
    }, 1000);
  };

  const socialProviders = [
    { id: 'kakao', name: '카카오', icon: 'chatbubble', color: '#FEE500', textColor: '#000' },
    { id: 'naver', name: '네이버', icon: 'logo-edge', color: '#03C75A', textColor: '#FFF' },
    { id: 'google', name: '구글', icon: 'logo-google', color: '#FFF', textColor: '#000' },
    { id: 'apple', name: 'Apple', icon: 'logo-apple', color: '#000', textColor: '#FFF' },
  ];

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 로고 섹션 */}
        <View style={styles.logoSection}>
          <Image
            source={require('../../ico-byou.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.title}>BYOU</Text>
          <Text style={styles.subtitle}>B2B 식용유 주문 플랫폼</Text>
        </View>

        {/* 설명 텍스트 */}
        <View style={styles.descriptionSection}>
          <Text style={styles.descriptionTitle}>간편하게 시작하세요</Text>
          <Text style={styles.descriptionText}>
            소셜 계정으로 3초만에 로그인하고{'\n'}
            BYOU의 모든 서비스를 이용해보세요
          </Text>
        </View>

        {/* 소셜 로그인 버튼들 */}
        <View style={styles.socialButtonsSection}>
          {socialProviders.map((provider) => (
            <TouchableOpacity
              key={provider.id}
              style={[
                styles.socialButton,
                { backgroundColor: provider.color },
                provider.id === 'google' && styles.googleButton,
              ]}
              onPress={() => handleSocialLogin(provider.name)}
              disabled={isLoading}
            >
              <Ionicons
                name={provider.icon as any}
                size={24}
                color={provider.textColor}
              />
              <Text style={[styles.socialButtonText, { color: provider.textColor }]}>
                {provider.name}로 시작하기
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* 이용 약관 */}
        <View style={styles.termsSection}>
          <Text style={styles.termsText}>
            로그인 시{' '}
            <Text style={styles.termsLink}>이용약관</Text> 및{' '}
            <Text style={styles.termsLink}>개인정보처리방침</Text>에{'\n'}
            동의하는 것으로 간주됩니다.
          </Text>
        </View>

        {/* 게스트 모드 */}
        <TouchableOpacity
          style={styles.guestButton}
          onPress={() => router.push('/(tabs)/')}
        >
          <Text style={styles.guestButtonText}>둘러보기</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 30,
    paddingVertical: 40,
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.text.secondary,
  },
  descriptionSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  descriptionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: 10,
  },
  descriptionText: {
    fontSize: 14,
    color: Colors.text.secondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  socialButtonsSection: {
    gap: 12,
    marginBottom: 30,
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
    borderRadius: 10,
    gap: 10,
  },
  googleButton: {
    borderWidth: 1,
    borderColor: Colors.border,
  },
  socialButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  termsSection: {
    alignItems: 'center',
    marginBottom: 20,
  },
  termsText: {
    fontSize: 12,
    color: Colors.text.secondary,
    textAlign: 'center',
    lineHeight: 18,
  },
  termsLink: {
    color: Colors.primary,
    textDecorationLine: 'underline',
  },
  guestButton: {
    alignItems: 'center',
    padding: 12,
  },
  guestButtonText: {
    fontSize: 16,
    color: Colors.text.secondary,
    textDecorationLine: 'underline',
  },
});
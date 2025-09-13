import React from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import KakaoLogin from './KakaoLogin';
import GoogleLogin from './GoogleLogin';
import NaverLogin from './NaverLogin';
import AppleLogin from './AppleLogin';
import { authService } from '../../api/services';
import tokenManager from '../../utils/tokenManager';

interface SocialLoginButtonsProps {
  onLoginSuccess?: (token: string, provider: string) => void;
  onLoginError?: (error: any) => void;
}

const SocialLoginButtons: React.FC<SocialLoginButtonsProps> = ({
  onLoginSuccess,
  onLoginError,
}) => {
  const handleLoginSuccess = async (token: string, provider: string, userInfo?: any) => {
    try {
      // 토큰 저장
      await tokenManager.saveToken(token);

      // 사용자 정보 저장
      if (userInfo) {
        await tokenManager.saveUserInfo({
          id: userInfo.id || '',
          email: userInfo.email || '',
          name: userInfo.name || '',
          profileImage: userInfo.profile_image || userInfo.profileImage,
        });
      }

      // API 클라이언트에 토큰 설정
      authService.setToken(token);

      // 성공 콜백 호출
      if (onLoginSuccess) {
        onLoginSuccess(token, provider);
      }

      Alert.alert('로그인 성공', `${provider} 로그인이 완료되었습니다.`);
    } catch (error) {
      console.error('Failed to save login data:', error);
      if (onLoginError) {
        onLoginError(error);
      }
    }
  };

  const handleLoginError = (error: any, provider: string) => {
    console.error(`${provider} login failed:`, error);

    if (onLoginError) {
      onLoginError(error);
    }

    Alert.alert(
      '로그인 실패',
      `${provider} 로그인 중 오류가 발생했습니다.\n${error.message || '다시 시도해주세요.'}`
    );
  };

  return (
    <View style={styles.container}>
      <KakaoLogin
        onSuccess={(token, userInfo) => handleLoginSuccess(token, 'Kakao', userInfo)}
        onError={(error) => handleLoginError(error, 'Kakao')}
      />

      <GoogleLogin
        onSuccess={(token, userInfo) => handleLoginSuccess(token, 'Google', userInfo)}
        onError={(error) => handleLoginError(error, 'Google')}
      />

      <NaverLogin
        onSuccess={(token, userInfo) => handleLoginSuccess(token, 'Naver', userInfo)}
        onError={(error) => handleLoginError(error, 'Naver')}
      />

      <AppleLogin
        onSuccess={(token, userInfo) => handleLoginSuccess(token, 'Apple', userInfo)}
        onError={(error) => handleLoginError(error, 'Apple')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 12,
    paddingHorizontal: 20,
  },
});

export default SocialLoginButtons;
import React, { useState } from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, Image } from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import * as AuthSession from 'expo-auth-session';
import { authService } from '../../api/services';

WebBrowser.maybeCompleteAuthSession();

interface KakaoLoginProps {
  onSuccess?: (token: string, userInfo?: any) => void;
  onError?: (error: any) => void;
}

const KAKAO_CLIENT_ID = 'YOUR_KAKAO_CLIENT_ID'; // 실제 클라이언트 ID로 교체 필요

const KakaoLogin: React.FC<KakaoLoginProps> = ({ onSuccess, onError }) => {
  const [loading, setLoading] = useState(false);

  // Expo AuthSession 설정
  const redirectUri = AuthSession.makeRedirectUri({
    scheme: 'byou',
    path: 'auth/kakao',
  });

  const discovery = {
    authorizationEndpoint: 'https://kauth.kakao.com/oauth/authorize',
    tokenEndpoint: 'https://kauth.kakao.com/oauth/token',
  };

  const [request, response, promptAsync] = AuthSession.useAuthRequest(
    {
      clientId: KAKAO_CLIENT_ID,
      scopes: ['account_email', 'profile_nickname', 'profile_image'],
      responseType: AuthSession.ResponseType.Code,
      redirectUri,
    },
    discovery
  );

  React.useEffect(() => {
    if (response?.type === 'success' && response.params.code) {
      handleKakaoCallback(response.params.code);
    } else if (response?.type === 'error') {
      setLoading(false);
      if (onError) {
        onError(new Error(response.error?.message || 'Kakao login failed'));
      }
    }
  }, [response]);

  const handleKakaoCallback = async (code: string) => {
    try {
      // 백엔드에 인증 코드 전송
      const result = await authService.socialLogin({
        provider: 'kakao',
        access_token: code, // 실제로는 백엔드에서 code를 access_token으로 교환
      });

      setLoading(false);

      if (onSuccess) {
        onSuccess(result.token, result.user);
      }
    } catch (error) {
      setLoading(false);
      if (onError) {
        onError(error);
      }
    }
  };

  const handlePress = () => {
    setLoading(true);
    promptAsync();
  };

  return (
    <TouchableOpacity
      style={[styles.button, styles.kakaoButton]}
      onPress={handlePress}
      disabled={loading || !request}
    >
      {loading ? (
        <ActivityIndicator color="#000000" />
      ) : (
        <>
          <Image
            source={{ uri: 'https://developers.kakao.com/assets/img/about/logos/kakaolink/kakaolink_btn_small.png' }}
            style={styles.icon}
          />
          <Text style={styles.kakaoText}>카카오로 로그인</Text>
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  kakaoButton: {
    backgroundColor: '#FEE500',
  },
  kakaoText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  icon: {
    width: 24,
    height: 24,
  },
});

export default KakaoLogin;
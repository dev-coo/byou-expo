import React, { useState } from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import * as AuthSession from 'expo-auth-session';
import { authService } from '../../api/services';

WebBrowser.maybeCompleteAuthSession();

interface NaverLoginProps {
  onSuccess?: (token: string, userInfo?: any) => void;
  onError?: (error: any) => void;
}

// Naver OAuth 설정 (실제 값으로 교체 필요)
const NAVER_CLIENT_ID = 'YOUR_NAVER_CLIENT_ID';
const NAVER_CLIENT_SECRET = 'YOUR_NAVER_CLIENT_SECRET';

const NaverLogin: React.FC<NaverLoginProps> = ({ onSuccess, onError }) => {
  const [loading, setLoading] = useState(false);

  const redirectUri = AuthSession.makeRedirectUri({
    scheme: 'byou',
    path: 'auth/naver',
  });

  const discovery = {
    authorizationEndpoint: 'https://nid.naver.com/oauth2.0/authorize',
    tokenEndpoint: 'https://nid.naver.com/oauth2.0/token',
  };

  const [request, response, promptAsync] = AuthSession.useAuthRequest(
    {
      clientId: NAVER_CLIENT_ID,
      clientSecret: NAVER_CLIENT_SECRET,
      scopes: ['name', 'email', 'profile_image'],
      responseType: AuthSession.ResponseType.Code,
      redirectUri,
    },
    discovery
  );

  React.useEffect(() => {
    if (response?.type === 'success' && response.params.code) {
      handleNaverCallback(response.params.code);
    } else if (response?.type === 'error') {
      setLoading(false);
      if (onError) {
        onError(new Error('Naver login failed'));
      }
    }
  }, [response]);

  const handleNaverCallback = async (code: string) => {
    try {
      // 실제로는 백엔드에서 code를 access_token으로 교환해야 함
      // 여기서는 임시로 code를 전송
      const result = await authService.socialLogin({
        provider: 'naver',
        access_token: code,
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
      style={[styles.button, styles.naverButton]}
      onPress={handlePress}
      disabled={loading || !request}
    >
      {loading ? (
        <ActivityIndicator color="#FFFFFF" />
      ) : (
        <>
          <Text style={styles.naverLogo}>N</Text>
          <Text style={styles.naverText}>네이버로 로그인</Text>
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
  naverButton: {
    backgroundColor: '#03C75A',
  },
  naverLogo: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginRight: 8,
  },
  naverText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default NaverLogin;
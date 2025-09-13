import React, { useState } from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import * as Google from 'expo-auth-session/providers/google';
import { authService } from '../../api/services';
import { Ionicons } from '@expo/vector-icons';

WebBrowser.maybeCompleteAuthSession();

interface GoogleLoginProps {
  onSuccess?: (token: string, userInfo?: any) => void;
  onError?: (error: any) => void;
}

// Google OAuth 설정 (실제 값으로 교체 필요)
const GOOGLE_CLIENT_ID = 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com';
const GOOGLE_CLIENT_SECRET = 'YOUR_GOOGLE_CLIENT_SECRET';

const GoogleLogin: React.FC<GoogleLoginProps> = ({ onSuccess, onError }) => {
  const [loading, setLoading] = useState(false);

  const [request, response, promptAsync] = Google.useAuthRequest({
    clientId: GOOGLE_CLIENT_ID,
    clientSecret: GOOGLE_CLIENT_SECRET,
    scopes: ['openid', 'profile', 'email'],
  });

  React.useEffect(() => {
    if (response?.type === 'success') {
      const { authentication } = response;
      if (authentication?.accessToken) {
        handleGoogleLogin(authentication.accessToken);
      }
    } else if (response?.type === 'error') {
      setLoading(false);
      if (onError) {
        onError(new Error('Google login failed'));
      }
    }
  }, [response]);

  const handleGoogleLogin = async (accessToken: string) => {
    try {
      // 백엔드에 액세스 토큰 전송
      const result = await authService.socialLogin({
        provider: 'google',
        access_token: accessToken,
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
      style={[styles.button, styles.googleButton]}
      onPress={handlePress}
      disabled={loading || !request}
    >
      {loading ? (
        <ActivityIndicator color="#4285F4" />
      ) : (
        <>
          <Ionicons name="logo-google" size={24} color="#4285F4" />
          <Text style={styles.googleText}>Google로 로그인</Text>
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
  googleButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  googleText: {
    color: '#333333',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});

export default GoogleLogin;
import React, { useState } from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, Platform } from 'react-native';
import * as AppleAuthentication from 'expo-apple-authentication';
import { authService } from '../../api/services';
import { Ionicons } from '@expo/vector-icons';

interface AppleLoginProps {
  onSuccess?: (token: string, userInfo?: any) => void;
  onError?: (error: any) => void;
}

const AppleLogin: React.FC<AppleLoginProps> = ({ onSuccess, onError }) => {
  const [loading, setLoading] = useState(false);
  const [isAvailable, setIsAvailable] = useState(false);

  React.useEffect(() => {
    // Apple 로그인이 가능한지 확인
    checkAvailability();
  }, []);

  const checkAvailability = async () => {
    if (Platform.OS === 'ios') {
      const available = await AppleAuthentication.isAvailableAsync();
      setIsAvailable(available);
    }
  };

  const handleAppleLogin = async () => {
    try {
      setLoading(true);

      const credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
      });

      // 백엔드에 Apple 인증 정보 전송
      const result = await authService.socialLogin({
        provider: 'apple',
        access_token: credential.identityToken || '',
      });

      setLoading(false);

      if (onSuccess) {
        onSuccess(result.token, {
          id: credential.user,
          email: credential.email,
          name: credential.fullName
            ? `${credential.fullName.givenName || ''} ${credential.fullName.familyName || ''}`
            : '',
        });
      }
    } catch (error: any) {
      setLoading(false);
      if (error.code !== 'ERR_CANCELED') {
        if (onError) {
          onError(error);
        }
      }
    }
  };

  // iOS가 아니거나 Apple 로그인을 사용할 수 없는 경우 버튼을 표시하지 않음
  if (!isAvailable) {
    return null;
  }

  return (
    <TouchableOpacity
      style={[styles.button, styles.appleButton]}
      onPress={handleAppleLogin}
      disabled={loading}
    >
      {loading ? (
        <ActivityIndicator color="#FFFFFF" />
      ) : (
        <>
          <Ionicons name="logo-apple" size={24} color="#FFFFFF" />
          <Text style={styles.appleText}>Apple로 로그인</Text>
        </>
      )}
    </TouchableOpacity>
  );
};

// Apple 로그인 버튼 (iOS 네이티브 스타일)
export const AppleAuthButton: React.FC<AppleLoginProps> = ({ onSuccess, onError }) => {
  const [isAvailable, setIsAvailable] = useState(false);

  React.useEffect(() => {
    checkAvailability();
  }, []);

  const checkAvailability = async () => {
    if (Platform.OS === 'ios') {
      const available = await AppleAuthentication.isAvailableAsync();
      setIsAvailable(available);
    }
  };

  const handleAppleLogin = async () => {
    try {
      const credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
      });

      const result = await authService.socialLogin({
        provider: 'apple',
        access_token: credential.identityToken || '',
      });

      if (onSuccess) {
        onSuccess(result.token, {
          id: credential.user,
          email: credential.email,
          name: credential.fullName
            ? `${credential.fullName.givenName || ''} ${credential.fullName.familyName || ''}`
            : '',
        });
      }
    } catch (error: any) {
      if (error.code !== 'ERR_CANCELED' && onError) {
        onError(error);
      }
    }
  };

  if (!isAvailable) {
    return null;
  }

  return (
    <AppleAuthentication.AppleAuthenticationButton
      buttonType={AppleAuthentication.AppleAuthenticationButtonType.SIGN_IN}
      buttonStyle={AppleAuthentication.AppleAuthenticationButtonStyle.BLACK}
      cornerRadius={8}
      style={styles.appleAuthButton}
      onPress={handleAppleLogin}
    />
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
  appleButton: {
    backgroundColor: '#000000',
  },
  appleText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  appleAuthButton: {
    width: '100%',
    height: 50,
  },
});

export default AppleLogin;
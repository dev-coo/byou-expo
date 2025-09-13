import AsyncStorage from '@react-native-async-storage/async-storage';

const TOKEN_KEY = '@byou_jwt_token';
const TOKEN_EXPIRY_KEY = '@byou_jwt_expiry';
const USER_INFO_KEY = '@byou_user_info';

interface TokenData {
  token: string;
  expiresAt?: string;
}

interface UserInfo {
  id: string;
  email: string;
  name: string;
  profileImage?: string;
}

class TokenManager {
  /**
   * JWT 토큰 저장
   */
  async saveToken(token: string, expiresIn?: number): Promise<void> {
    try {
      await AsyncStorage.setItem(TOKEN_KEY, token);

      // 만료 시간 설정 (기본 7일)
      if (expiresIn) {
        const expiryDate = new Date();
        expiryDate.setSeconds(expiryDate.getSeconds() + expiresIn);
        await AsyncStorage.setItem(TOKEN_EXPIRY_KEY, expiryDate.toISOString());
      } else {
        // 기본 7일
        const expiryDate = new Date();
        expiryDate.setDate(expiryDate.getDate() + 7);
        await AsyncStorage.setItem(TOKEN_EXPIRY_KEY, expiryDate.toISOString());
      }
    } catch (error) {
      console.error('Failed to save token:', error);
      throw error;
    }
  }

  /**
   * JWT 토큰 조회
   */
  async getToken(): Promise<string | null> {
    try {
      const token = await AsyncStorage.getItem(TOKEN_KEY);

      if (!token) return null;

      // 만료 시간 체크
      const isValid = await this.isTokenValid();
      if (!isValid) {
        await this.clearToken();
        return null;
      }

      return token;
    } catch (error) {
      console.error('Failed to get token:', error);
      return null;
    }
  }

  /**
   * 토큰 유효성 검사
   */
  async isTokenValid(): Promise<boolean> {
    try {
      const expiryDateStr = await AsyncStorage.getItem(TOKEN_EXPIRY_KEY);

      if (!expiryDateStr) return false;

      const expiryDate = new Date(expiryDateStr);
      const now = new Date();

      return now < expiryDate;
    } catch (error) {
      console.error('Failed to check token validity:', error);
      return false;
    }
  }

  /**
   * 토큰 삭제
   */
  async clearToken(): Promise<void> {
    try {
      await AsyncStorage.multiRemove([TOKEN_KEY, TOKEN_EXPIRY_KEY]);
    } catch (error) {
      console.error('Failed to clear token:', error);
      throw error;
    }
  }

  /**
   * 사용자 정보 저장
   */
  async saveUserInfo(userInfo: UserInfo): Promise<void> {
    try {
      await AsyncStorage.setItem(USER_INFO_KEY, JSON.stringify(userInfo));
    } catch (error) {
      console.error('Failed to save user info:', error);
      throw error;
    }
  }

  /**
   * 사용자 정보 조회
   */
  async getUserInfo(): Promise<UserInfo | null> {
    try {
      const userInfoStr = await AsyncStorage.getItem(USER_INFO_KEY);

      if (!userInfoStr) return null;

      return JSON.parse(userInfoStr);
    } catch (error) {
      console.error('Failed to get user info:', error);
      return null;
    }
  }

  /**
   * 사용자 정보 삭제
   */
  async clearUserInfo(): Promise<void> {
    try {
      await AsyncStorage.removeItem(USER_INFO_KEY);
    } catch (error) {
      console.error('Failed to clear user info:', error);
      throw error;
    }
  }

  /**
   * 모든 인증 데이터 삭제 (로그아웃)
   */
  async clearAll(): Promise<void> {
    try {
      await AsyncStorage.multiRemove([TOKEN_KEY, TOKEN_EXPIRY_KEY, USER_INFO_KEY]);
    } catch (error) {
      console.error('Failed to clear all auth data:', error);
      throw error;
    }
  }

  /**
   * 토큰 갱신 필요 여부 확인 (만료 1일 전)
   */
  async shouldRefreshToken(): Promise<boolean> {
    try {
      const expiryDateStr = await AsyncStorage.getItem(TOKEN_EXPIRY_KEY);

      if (!expiryDateStr) return false;

      const expiryDate = new Date(expiryDateStr);
      const now = new Date();
      const oneDayBefore = new Date(expiryDate);
      oneDayBefore.setDate(oneDayBefore.getDate() - 1);

      return now >= oneDayBefore && now < expiryDate;
    } catch (error) {
      console.error('Failed to check token refresh status:', error);
      return false;
    }
  }

  /**
   * 토큰 정보 디버깅용 출력
   */
  async debugTokenInfo(): Promise<void> {
    try {
      const token = await AsyncStorage.getItem(TOKEN_KEY);
      const expiry = await AsyncStorage.getItem(TOKEN_EXPIRY_KEY);
      const userInfo = await AsyncStorage.getItem(USER_INFO_KEY);

      console.log('=== Token Debug Info ===');
      console.log('Token exists:', !!token);
      console.log('Token:', token ? `${token.substring(0, 20)}...` : 'None');
      console.log('Expiry:', expiry || 'Not set');
      console.log('Is valid:', await this.isTokenValid());
      console.log('Should refresh:', await this.shouldRefreshToken());
      console.log('User info:', userInfo ? JSON.parse(userInfo) : 'None');
      console.log('=======================');
    } catch (error) {
      console.error('Failed to debug token info:', error);
    }
  }
}

export default new TokenManager();
import apiClient from '../client';
import {
  LoginCheckSuccessResponse,
  SocialLoginRequest,
  SocialLoginResponse,
  CommonErrorResponse
} from '../../types/api';

class AuthService {
  /**
   * API 서버 연결 테스트 (Ping)
   */
  async ping(): Promise<{ ping: string }> {
    try {
      const response = await apiClient.axios.get<{ ping: string }>('/ping');
      return response.data;
    } catch (error) {
      console.error('Failed to ping server:', error);
      throw error;
    }
  }

  /**
   * 로그인 상태 확인 (JWT 토큰 검증)
   */
  async checkLogin(): Promise<LoginCheckSuccessResponse> {
    try {
      const response = await apiClient.axios.post<LoginCheckSuccessResponse>('/auth/Chklogin');
      return response.data;
    } catch (error) {
      console.error('Failed to check login status:', error);
      throw error;
    }
  }

  /**
   * 소셜 로그인 (구글, 네이버, 애플, 카카오)
   */
  async socialLogin(data: SocialLoginRequest): Promise<SocialLoginResponse> {
    try {
      const response = await apiClient.axios.post<SocialLoginResponse>('/auth/social', data);

      // 토큰을 받으면 자동으로 API 클라이언트에 설정
      if (response.data.token) {
        apiClient.setAuthToken(response.data.token);
      }

      return response.data;
    } catch (error) {
      console.error('Failed to login with social provider:', error);
      throw error;
    }
  }

  /**
   * 카카오 OAuth 콜백 처리
   * 실제로는 리다이렉트 URL이므로 직접 호출하지 않음
   */
  getKakaoAuthUrl(clientId: string): string {
    const redirectUri = 'https://api.byou.kr:3030/api/auth/kakao';
    const scope = 'account_email,profile_nickname,profile_image';

    return `https://kauth.kakao.com/oauth/authorize?` +
      `client_id=${clientId}&` +
      `redirect_uri=${encodeURIComponent(redirectUri)}&` +
      `response_type=code&` +
      `scope=${scope}`;
  }

  /**
   * 로그아웃
   */
  async logout(): Promise<{ message: string }> {
    try {
      const response = await apiClient.axios.post<{ message: string }>('/auth/logout');

      // 로그아웃 후 토큰 제거
      apiClient.clearAuthToken();

      return response.data;
    } catch (error) {
      console.error('Failed to logout:', error);
      throw error;
    }
  }

  /**
   * 토큰 설정 (수동으로 토큰을 설정할 때 사용)
   */
  setToken(token: string) {
    apiClient.setAuthToken(token);
    // 필요시 로컬 스토리지나 AsyncStorage에도 저장
    this.saveToken(token);
  }

  /**
   * 토큰 제거
   */
  clearToken() {
    apiClient.clearAuthToken();
    this.removeToken();
  }

  /**
   * 토큰 저장 (로컬 스토리지 - 웹용)
   * React Native에서는 AsyncStorage 사용 필요
   */
  private saveToken(token: string) {
    try {
      // 웹 환경
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem('jwt_token', token);
      }
      // React Native 환경에서는 AsyncStorage 사용
      // AsyncStorage.setItem('jwt_token', token);
    } catch (error) {
      console.error('Failed to save token:', error);
    }
  }

  /**
   * 토큰 불러오기
   */
  getToken(): string | null {
    try {
      // 웹 환경
      if (typeof window !== 'undefined' && window.localStorage) {
        return localStorage.getItem('jwt_token');
      }
      // React Native 환경에서는 AsyncStorage 사용
      // return await AsyncStorage.getItem('jwt_token');
      return null;
    } catch (error) {
      console.error('Failed to get token:', error);
      return null;
    }
  }

  /**
   * 토큰 삭제
   */
  private removeToken() {
    try {
      // 웹 환경
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.removeItem('jwt_token');
      }
      // React Native 환경에서는 AsyncStorage 사용
      // AsyncStorage.removeItem('jwt_token');
    } catch (error) {
      console.error('Failed to remove token:', error);
    }
  }

  /**
   * 자동 로그인 체크 (앱 시작 시)
   */
  async autoLogin(): Promise<boolean> {
    try {
      const token = this.getToken();
      if (!token) return false;

      // 토큰 설정
      apiClient.setAuthToken(token);

      // 토큰 유효성 검증
      const result = await this.checkLogin();
      return result.valid;
    } catch (error) {
      console.error('Auto login failed:', error);
      // 토큰이 유효하지 않으면 제거
      this.clearToken();
      return false;
    }
  }
}

export default new AuthService();
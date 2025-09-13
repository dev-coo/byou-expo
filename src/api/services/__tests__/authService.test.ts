import MockAdapter from 'axios-mock-adapter';
import apiClient from '../../client';
import authService from '../authService';

describe('AuthService', () => {
  let mock: MockAdapter;

  beforeEach(() => {
    mock = new MockAdapter(apiClient.axios);
    // Clear any stored tokens
    authService.clearToken();
  });

  afterEach(() => {
    mock.restore();
  });

  describe('ping', () => {
    it('should ping server successfully', async () => {
      mock.onGet('/ping').reply(200, {
        ping: 'pong',
      });

      const result = await authService.ping();

      expect(result.ping).toBe('pong');
    });

    it('should handle ping errors', async () => {
      mock.onGet('/ping').reply(500);

      await expect(authService.ping()).rejects.toThrow();
    });
  });

  describe('checkLogin', () => {
    it('should check login status successfully', async () => {
      const mockResponse = {
        valid: true,
        user_id: 'user123',
        message: '유효한 토큰',
      };

      mock.onPost('/auth/Chklogin').reply(200, mockResponse);

      const result = await authService.checkLogin();

      expect(result).toEqual(mockResponse);
      expect(result.valid).toBe(true);
    });

    it('should handle invalid token', async () => {
      mock.onPost('/auth/Chklogin').reply(401, {
        error: 'Unauthorized',
        message: '유효하지 않은 토큰',
      });

      await expect(authService.checkLogin()).rejects.toThrow();
    });
  });

  describe('socialLogin', () => {
    it('should login with Google successfully', async () => {
      const mockResponse = {
        token: 'jwt-token-123',
        user: {
          id: 'user123',
          email: 'test@example.com',
          name: 'Test User',
          profile_image: 'https://example.com/profile.jpg',
        },
      };

      mock.onPost('/auth/social').reply(200, mockResponse);

      const result = await authService.socialLogin({
        provider: 'google',
        access_token: 'google-access-token',
      });

      expect(result).toEqual(mockResponse);
      expect(result.token).toBe('jwt-token-123');
    });

    it('should login with Kakao successfully', async () => {
      const mockResponse = {
        token: 'jwt-token-kakao',
        user: {
          id: 'kakao123',
          email: 'kakao@example.com',
          name: 'Kakao User',
        },
      };

      mock.onPost('/auth/social').reply(200, mockResponse);

      const result = await authService.socialLogin({
        provider: 'kakao',
        access_token: 'kakao-access-token',
      });

      expect(result).toEqual(mockResponse);
      expect(result.user.name).toBe('Kakao User');
    });

    it('should handle social login errors', async () => {
      mock.onPost('/auth/social').reply(400, {
        error: 'Invalid provider',
        message: '지원하지 않는 소셜 로그인 제공자',
      });

      await expect(
        authService.socialLogin({
          provider: 'google',
          access_token: 'invalid-token',
        })
      ).rejects.toThrow();
    });
  });

  describe('logout', () => {
    it('should logout successfully', async () => {
      mock.onPost('/auth/logout').reply(200, {
        message: '로그아웃 성공',
      });

      const result = await authService.logout();

      expect(result.message).toBe('로그아웃 성공');
    });
  });

  describe('token management', () => {
    it('should set and get token', () => {
      const token = 'test-jwt-token';

      authService.setToken(token);

      // 토큰이 API 클라이언트에 설정되었는지 확인
      expect(apiClient.axios.defaults.headers.common['Authorization']).toBe(`Bearer ${token}`);
    });

    it('should clear token', () => {
      authService.setToken('test-token');
      authService.clearToken();

      expect(apiClient.axios.defaults.headers.common['Authorization']).toBeUndefined();
    });
  });

  describe('getKakaoAuthUrl', () => {
    it('should generate correct Kakao OAuth URL', () => {
      const clientId = 'test-client-id';
      const url = authService.getKakaoAuthUrl(clientId);

      expect(url).toContain('https://kauth.kakao.com/oauth/authorize');
      expect(url).toContain(`client_id=${clientId}`);
      expect(url).toContain('response_type=code');
      expect(url).toContain('scope=account_email,profile_nickname,profile_image');
    });
  });

  describe('autoLogin', () => {
    it('should return false when no token exists', async () => {
      const result = await authService.autoLogin();

      expect(result).toBe(false);
    });

    it('should validate existing token', async () => {
      // Mock localStorage for web
      const mockGetToken = jest.spyOn(authService, 'getToken').mockReturnValue('existing-token');

      mock.onPost('/auth/Chklogin').reply(200, {
        valid: true,
        user_id: 'user123',
        message: '유효한 토큰',
      });

      const result = await authService.autoLogin();

      expect(result).toBe(true);
      mockGetToken.mockRestore();
    });

    it('should clear invalid token', async () => {
      const mockGetToken = jest.spyOn(authService, 'getToken').mockReturnValue('invalid-token');
      const mockClearToken = jest.spyOn(authService, 'clearToken');

      mock.onPost('/auth/Chklogin').reply(401);

      const result = await authService.autoLogin();

      expect(result).toBe(false);
      expect(mockClearToken).toHaveBeenCalled();

      mockGetToken.mockRestore();
      mockClearToken.mockRestore();
    });
  });
});
import axios, { AxiosInstance } from 'axios';
import { Platform } from 'react-native';

const BASE_URL = 'https://byou.mesoft.kr:3030/api';

// CORS 프록시 설정
const CORS_PROXY = 'https://corsproxy.io/?';

// 플랫폼별 URL 처리
const getBaseURL = () => {
  // 웹 환경에서 CORS 프록시 사용
  if (Platform.OS === 'web' && __DEV__) {
    console.log('Using CORS proxy for web development');
    return `${CORS_PROXY}${encodeURIComponent(BASE_URL)}`;
  }

  // React Native (iOS/Android)에서는 프록시 없이 직접 연결
  // 하지만 HTTPS 인증서 문제가 있을 수 있음
  return BASE_URL;
};

class ApiClient {
  private instance: AxiosInstance;
  private useProxy: boolean = false;

  constructor() {
    this.instance = axios.create({
      baseURL: BASE_URL, // 초기값은 직접 연결
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      // React Native에서 SSL 인증서 문제 무시 (개발용)
      // 주의: 프로덕션에서는 사용하지 마세요
      ...(Platform.OS !== 'web' && __DEV__ && {
        rejectUnauthorized: false,
      }),
    });

    // Request interceptor - 토큰 추가용 (추후 구현)
    this.instance.interceptors.request.use(
      (config) => {
        // 프록시 사용 여부에 따라 URL 조정
        if (this.useProxy && config.url && !config.url.startsWith('http')) {
          const fullUrl = `${BASE_URL}${config.url}`;
          config.url = `${CORS_PROXY}${encodeURIComponent(fullUrl)}`;
          config.baseURL = ''; // baseURL 비활성화
        }

        // TODO: 토큰이 있으면 헤더에 추가
        // const token = getToken();
        // if (token) {
        //   config.headers.Authorization = `Bearer ${token}`;
        // }

        // 개발 환경 로깅
        if (__DEV__) {
          console.log('API Request:', config.method?.toUpperCase(), config.url || config.baseURL + config.url);
        }

        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor - 에러 처리
    this.instance.interceptors.response.use(
      (response) => {
        // 개발 환경 로깅
        if (__DEV__) {
          console.log('API Response:', response.status, response.config.url);
        }
        return response;
      },
      (error) => {
        if (error.response) {
          // 서버 응답이 있는 경우
          switch (error.response.status) {
            case 401:
              // 인증 에러 처리
              console.error('Authentication error');
              // TODO: 로그아웃 처리 또는 토큰 갱신
              break;
            case 403:
              console.error('Permission denied');
              break;
            case 404:
              console.error('Resource not found');
              break;
            case 500:
              console.error('Server error');
              break;
            default:
              console.error('API error:', error.response.data);
          }
        } else if (error.request) {
          // 요청은 보냈지만 응답이 없는 경우
          console.error('No response from server');

          // CORS 에러 체크
          if (error.message === 'Network Error') {
            if (Platform.OS === 'web') {
              console.error('CORS 에러 발생! 프록시를 활성화하세요.');
              console.error('apiClient.enableProxy()를 호출하거나');
              console.error('API 테스트 페이지에서 "CORS 프록시 활성화" 버튼을 클릭하세요.');
            } else {
              console.error('네트워크 에러 발생!');
              console.error('1. 인터넷 연결 확인');
              console.error('2. HTTPS 인증서 문제일 수 있음');
              console.error('3. 프록시 활성화 시도: apiClient.enableProxy()');
            }
          }
        } else {
          // 요청 설정 중 에러가 발생한 경우
          console.error('Request error:', error.message);
        }
        return Promise.reject(error);
      }
    );
  }

  // 프록시 활성화/비활성화
  enableProxy() {
    this.useProxy = true;
    this.instance.defaults.baseURL = '';
    console.log('CORS Proxy enabled');
  }

  disableProxy() {
    this.useProxy = false;
    this.instance.defaults.baseURL = BASE_URL;
    console.log('CORS Proxy disabled');
  }

  isProxyEnabled() {
    return this.useProxy;
  }

  // 토큰 설정 메서드 (수동으로 토큰 설정 시 사용)
  setAuthToken(token: string) {
    this.instance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }

  // 토큰 제거 메서드
  clearAuthToken() {
    delete this.instance.defaults.headers.common['Authorization'];
  }

  get axios() {
    return this.instance;
  }
}

// 싱글톤 인스턴스
const apiClient = new ApiClient();

// 개발 환경에서 자동으로 프록시 활성화 (웹인 경우)
if (__DEV__ && Platform.OS === 'web') {
  apiClient.enableProxy();
}

export default apiClient;
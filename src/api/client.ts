import axios, { AxiosInstance } from 'axios';

const BASE_URL = 'https://byou.mesoft.kr:3030/api';

// 개발 환경에서 프록시 서버 사용 (CORS 우회)
// React Native에서는 CORS 문제가 없지만, 웹에서 테스트할 때 필요
const getBaseURL = () => {
  // 웹 환경에서만 프록시 사용
  if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
    // 개발 서버에서 프록시 설정이 필요
    // 또는 CORS 프록시 서비스 사용
    // return 'https://cors-anywhere.herokuapp.com/' + BASE_URL;
    return BASE_URL;
  }
  return BASE_URL;
};

class ApiClient {
  private instance: AxiosInstance;

  constructor() {
    this.instance = axios.create({
      baseURL: getBaseURL(),
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      // 웹 환경에서 쿠키 전송 허용
      withCredentials: false, // CORS 에러 방지를 위해 false로 설정
    });

    // Request interceptor - 토큰 추가용 (추후 구현)
    this.instance.interceptors.request.use(
      (config) => {
        // TODO: 토큰이 있으면 헤더에 추가
        // const token = getToken();
        // if (token) {
        //   config.headers.Authorization = `Bearer ${token}`;
        // }

        // 개발 환경 로깅
        if (__DEV__) {
          console.log('API Request:', config.method?.toUpperCase(), config.url);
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
          if (error.message === 'Network Error' && typeof window !== 'undefined') {
            console.error('CORS 에러 발생! 다음을 확인하세요:');
            console.error('1. 서버에서 CORS 헤더를 설정했는지 확인');
            console.error('2. React Native 앱에서 테스트 (CORS 문제 없음)');
            console.error('3. 프록시 서버 사용 고려');
          }
        } else {
          // 요청 설정 중 에러가 발생한 경우
          console.error('Request error:', error.message);
        }
        return Promise.reject(error);
      }
    );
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

export default apiClient;
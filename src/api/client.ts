import axios, { AxiosInstance } from 'axios';

const BASE_URL = 'https://byou.mesoft.kr:3030/api';

class ApiClient {
  private instance: AxiosInstance;

  constructor() {
    this.instance = axios.create({
      baseURL: BASE_URL,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor - 토큰 추가용 (추후 구현)
    this.instance.interceptors.request.use(
      (config) => {
        // TODO: 토큰이 있으면 헤더에 추가
        // const token = getToken();
        // if (token) {
        //   config.headers.Authorization = `Bearer ${token}`;
        // }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor - 에러 처리
    this.instance.interceptors.response.use(
      (response) => {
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
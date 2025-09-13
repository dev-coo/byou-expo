# BYOU B2B 오일 주문 관리 시스템 - 기술 아키텍처

## 📋 목차
1. [시스템 아키텍처](#시스템-아키텍처)
2. [기술 스택](#기술-스택)
3. [프로젝트 구조](#프로젝트-구조)
4. [프론트엔드 아키텍처](#프론트엔드-아키텍처)
5. [상태 관리](#상태-관리)
6. [API 통신](#api-통신)
7. [인증 및 보안](#인증-및-보안)
8. [데이터 관리](#데이터-관리)
9. [성능 최적화](#성능-최적화)
10. [배포 전략](#배포-전략)

## 시스템 아키텍처

### 전체 시스템 구성도

```
┌─────────────────────────────────────────────────────────────┐
│                         Client Layer                         │
├─────────────────┬────────────────┬──────────────────────────┤
│   iOS App       │  Android App   │      Web (Future)        │
│  (React Native) │ (React Native) │    (React Native Web)    │
└────────┬────────┴────────┬───────┴──────────┬───────────────┘
         │                 │                  │
         └─────────────────┼──────────────────┘
                           │ HTTPS
                           ↓
┌──────────────────────────────────────────────────────────────┐
│                         API Gateway                          │
│              https://byou.mesoft.kr:3030/api                 │
│                    (Swagger Documentation)                   │
├──────────────────────────────────────────────────────────────┤
│  • Authentication Service  │  • Order Management Service    │
│  • Product Service         │  • User Management Service     │
│  • Payment Service         │  • Notification Service        │
└──────────────────────────────────────────────────────────────┘
                           │
                           ↓
┌──────────────────────────────────────────────────────────────┐
│                       Database Layer                         │
│                    (Managed by Backend)                      │
└──────────────────────────────────────────────────────────────┘
```

### 데이터 플로우

```
User Action → UI Component → Event Handler → API Call → State Update → UI Re-render
     ↑                                            ↓
     └──────────── Push Notification ←────────────┘
```

## 기술 스택

### Core Framework
| 기술 | 버전 | 선택 이유 |
|-----|------|----------|
| **React Native** | 0.79.6 | • 크로스 플랫폼 지원<br>• 활발한 커뮤니티<br>• 빠른 개발 속도 |
| **Expo** | ~53.0.22 | • 개발 환경 간소화<br>• OTA 업데이트 지원<br>• 네이티브 모듈 통합 용이 |
| **TypeScript** | ~5.8.3 | • 타입 안정성<br>• 개발 생산성 향상<br>• IDE 지원 우수 |

### Navigation & UI
| 기술 | 버전 | 용도 |
|-----|------|------|
| **Expo Router** | ^5.1.6 | 파일 기반 라우팅 시스템 |
| **NativeWind** | ^4.1.23 | Tailwind CSS for React Native |
| **React Native Reanimated** | ^4.1.0 | 고성능 애니메이션 |

### State Management
| 기술 | 버전 | 용도 |
|-----|------|------|
| **Zustand** | ^5.0.8 | 전역 상태 관리 (사용자, 설정) |
| **React Query** | ^5.87.1 | 서버 상태 관리 (API 데이터) |
| **React Hook Form** | ^7.62.0 | 폼 상태 관리 |

### Data & Security
| 기술 | 버전 | 용도 |
|-----|------|------|
| **Axios** | ^1.11.0 | HTTP 클라이언트 |
| **Expo SecureStore** | ^14.2.3 | 안전한 로컬 저장소 |
| **Zod** | ^4.1.5 | 런타임 타입 검증 |

## 프로젝트 구조

### 폴더 구조
```
byou-app/
├── app/                      # Expo Router 라우팅
│   ├── (auth)/              # 인증 관련 페이지
│   │   ├── _layout.tsx      # 인증 레이아웃
│   │   ├── login.tsx        # 소셜 로그인
│   │   ├── register.tsx     # 회원가입
│   │   └── onboarding.tsx   # 온보딩
│   ├── (tabs)/              # 메인 탭 네비게이션
│   │   ├── _layout.tsx      # 탭 레이아웃
│   │   ├── home.tsx         # 홈/대시보드
│   │   ├── products.tsx     # 상품 목록
│   │   ├── cart.tsx         # 장바구니
│   │   ├── orders.tsx       # 주문 내역
│   │   └── mypage.tsx       # 마이페이지
│   ├── _layout.tsx          # 루트 레이아웃
│   └── index.tsx            # 엔트리 포인트
│
├── components/              # 재사용 컴포넌트
│   ├── common/             # 공통 컴포넌트
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Modal.tsx
│   │   └── LoadingSpinner.tsx
│   ├── product/            # 상품 관련 컴포넌트
│   │   ├── ProductCard.tsx
│   │   ├── ProductList.tsx
│   │   └── ProductFilter.tsx
│   └── order/              # 주문 관련 컴포넌트
│       ├── OrderCard.tsx
│       ├── OrderStatus.tsx
│       └── OrderSummary.tsx
│
├── features/               # 기능별 모듈 (도메인 로직)
│   ├── auth/              # 인증 기능
│   │   ├── hooks/
│   │   ├── services/
│   │   └── types/
│   ├── product/           # 상품 기능
│   │   ├── hooks/
│   │   ├── services/
│   │   └── types/
│   └── order/             # 주문 기능
│       ├── hooks/
│       ├── services/
│       └── types/
│
├── services/              # API 서비스 레이어
│   ├── api.ts            # Axios 인스턴스 및 인터셉터
│   ├── auth.service.ts   # 인증 API
│   ├── product.service.ts # 상품 API
│   └── order.service.ts  # 주문 API
│
├── stores/                # Zustand 전역 상태
│   ├── authStore.ts      # 인증 상태
│   ├── cartStore.ts      # 장바구니 상태
│   └── settingStore.ts   # 앱 설정 상태
│
├── hooks/                 # 커스텀 훅
│   ├── useAuth.ts        # 인증 관련 훅
│   ├── useDebounce.ts    # 디바운스 훅
│   └── useInfiniteScroll.ts # 무한 스크롤 훅
│
├── utils/                 # 유틸리티 함수
│   ├── format.ts         # 포맷팅 함수
│   ├── validation.ts     # 검증 함수
│   └── constants.ts      # 상수 정의
│
├── types/                 # TypeScript 타입 정의
│   ├── api.types.ts      # API 응답 타입
│   ├── models.types.ts   # 데이터 모델 타입
│   └── navigation.types.ts # 네비게이션 타입
│
└── assets/               # 정적 자원
    ├── images/
    ├── fonts/
    └── icons/
```

### 파일 네이밍 규칙
- **컴포넌트**: `PascalCase.tsx` (예: `ProductCard.tsx`)
- **훅**: `camelCase.ts` (예: `useAuth.ts`)
- **서비스**: `camelCase.service.ts` (예: `auth.service.ts`)
- **타입**: `camelCase.types.ts` (예: `api.types.ts`)
- **유틸리티**: `camelCase.ts` (예: `format.ts`)

## 프론트엔드 아키텍처

### 컴포넌트 계층 구조

```
Pages (app/)
    ↓
Feature Components (features/)
    ↓
UI Components (components/)
    ↓
Base Components (components/common/)
```

### 컴포넌트 설계 원칙

#### 1. Container/Presentational Pattern
```typescript
// Container Component (스마트 컴포넌트)
// features/product/ProductListContainer.tsx
const ProductListContainer = () => {
  const { data, isLoading } = useProducts();
  const { addToCart } = useCart();
  
  return (
    <ProductList 
      products={data}
      isLoading={isLoading}
      onAddToCart={addToCart}
    />
  );
};

// Presentational Component (덤 컴포넌트)
// components/product/ProductList.tsx
interface ProductListProps {
  products: Product[];
  isLoading: boolean;
  onAddToCart: (product: Product) => void;
}

const ProductList = ({ products, isLoading, onAddToCart }: ProductListProps) => {
  // UI 로직만 포함
  return (
    <FlatList
      data={products}
      renderItem={({ item }) => (
        <ProductCard product={item} onPress={() => onAddToCart(item)} />
      )}
    />
  );
};
```

### 라우팅 구조 (Expo Router)

```typescript
// app/_layout.tsx - 루트 레이아웃
export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}

// app/(tabs)/_layout.tsx - 탭 레이아웃
export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="home" options={{ title: '홈' }} />
      <Tabs.Screen name="products" options={{ title: '상품' }} />
      <Tabs.Screen name="cart" options={{ title: '장바구니' }} />
      <Tabs.Screen name="orders" options={{ title: '주문' }} />
      <Tabs.Screen name="mypage" options={{ title: '마이페이지' }} />
    </Tabs>
  );
}
```

## 상태 관리

### 상태 관리 전략

```
┌──────────────────────────────────────┐
│          Component State              │
│         (useState, useReducer)        │
├──────────────────────────────────────┤
│           Global State                │
│            (Zustand)                  │
│  • User Info  • Settings  • Cart     │
├──────────────────────────────────────┤
│          Server State                 │
│         (React Query)                 │
│  • Products  • Orders  • API Data    │
├──────────────────────────────────────┤
│          Form State                   │
│       (React Hook Form)               │
│  • Validation  • Submission           │
└──────────────────────────────────────┘
```

### Zustand Store 예시

```typescript
// stores/authStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (user: User, token: string) => void;
  logout: () => void;
}

const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      
      login: (user, token) => set({
        user,
        token,
        isAuthenticated: true,
      }),
      
      logout: () => set({
        user: null,
        token: null,
        isAuthenticated: false,
      }),
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => SecureStore),
    }
  )
);
```

### React Query 설정

```typescript
// app/_layout.tsx
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      staleTime: 5 * 60 * 1000, // 5분
      cacheTime: 10 * 60 * 1000, // 10분
      refetchOnWindowFocus: true,
      refetchOnReconnect: true,
    },
    mutations: {
      retry: 1,
      onError: (error) => {
        // 전역 에러 처리
        Toast.show({
          type: 'error',
          text1: '오류가 발생했습니다',
          text2: error.message,
        });
      },
    },
  },
});
```

## API 통신

### API 기본 정보
- **Base URL**: `https://byou.mesoft.kr:3030/api`
- **Documentation**: [Swagger UI](https://byou.mesoft.kr:3030/api/swaggerui/)
- **Authentication**: JWT Bearer Token

### Axios 인스턴스 설정

```typescript
// services/api.ts
import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

const api = axios.create({
  baseURL: 'https://byou.mesoft.kr:3030/api',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor
api.interceptors.request.use(
  async (config) => {
    const token = await SecureStore.getItemAsync('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      try {
        const refreshToken = await SecureStore.getItemAsync('refresh_token');
        const response = await api.post('/auth/refresh', { refreshToken });
        const { accessToken } = response.data;
        
        await SecureStore.setItemAsync('access_token', accessToken);
        originalRequest.headers.Authorization = `Bearer ${accessToken}`;
        
        return api(originalRequest);
      } catch (refreshError) {
        // 리프레시 실패 시 로그아웃
        useAuthStore.getState().logout();
        router.replace('/login');
        return Promise.reject(refreshError);
      }
    }
    
    return Promise.reject(error);
  }
);
```

### API 서비스 레이어

```typescript
// services/product.service.ts
import api from './api';

export const productService = {
  /**
   * 상품 목록 조회
   * @param params - 필터 파라미터
   * @returns 상품 목록
   */
  async getProducts(params?: ProductFilterParams): Promise<Product[]> {
    const { data } = await api.get('/products', { params });
    return data;
  },
  
  /**
   * 상품 상세 조회
   * @param id - 상품 ID
   * @returns 상품 상세 정보
   */
  async getProduct(id: string): Promise<Product> {
    const { data } = await api.get(`/products/${id}`);
    return data;
  },
};
```

### React Query Hook

```typescript
// features/product/hooks/useProducts.ts
import { useQuery } from '@tanstack/react-query';
import { productService } from '@/services/product.service';

export const useProducts = (params?: ProductFilterParams) => {
  return useQuery({
    queryKey: ['products', params],
    queryFn: () => productService.getProducts(params),
    staleTime: 5 * 60 * 1000,
  });
};

export const useProduct = (id: string) => {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => productService.getProduct(id),
    enabled: !!id,
  });
};
```

## 인증 및 보안

### 소셜 로그인 플로우

```
User → Social Provider → Backend API → JWT Token → App Storage
  1. 소셜 로그인 선택 (Google/Apple/Naver/Kakao)
  2. OAuth 인증 진행
  3. 인증 코드를 백엔드로 전송
  4. 백엔드에서 사용자 검증 및 JWT 발급
  5. Access Token + Refresh Token 저장
  6. 앱 메인 화면 진입
```

### 소셜 로그인 구현

```typescript
// features/auth/services/auth.service.ts
import * as WebBrowser from 'expo-web-browser';
import * as AuthSession from 'expo-auth-session';

export const authService = {
  /**
   * Google 로그인
   */
  async loginWithGoogle() {
    const discovery = AuthSession.useAutoDiscovery('https://accounts.google.com');
    const [request, response, promptAsync] = AuthSession.useAuthRequest(
      {
        clientId: GOOGLE_CLIENT_ID,
        scopes: ['openid', 'profile', 'email'],
        responseType: AuthSession.ResponseType.Code,
      },
      discovery
    );
    
    const result = await promptAsync();
    if (result.type === 'success') {
      // 백엔드로 인증 코드 전송
      const { data } = await api.post('/auth/google', {
        code: result.params.code,
      });
      
      // 토큰 저장
      await SecureStore.setItemAsync('access_token', data.accessToken);
      await SecureStore.setItemAsync('refresh_token', data.refreshToken);
      
      return data;
    }
  },
  
  /**
   * 카카오 로그인
   */
  async loginWithKakao() {
    // 카카오 로그인 구현
  },
};
```

### 토큰 관리

```typescript
// utils/tokenManager.ts
import * as SecureStore from 'expo-secure-store';

class TokenManager {
  private readonly ACCESS_TOKEN_KEY = 'access_token';
  private readonly REFRESH_TOKEN_KEY = 'refresh_token';
  
  async getAccessToken(): Promise<string | null> {
    return await SecureStore.getItemAsync(this.ACCESS_TOKEN_KEY);
  }
  
  async setAccessToken(token: string): Promise<void> {
    await SecureStore.setItemAsync(this.ACCESS_TOKEN_KEY, token);
  }
  
  async getRefreshToken(): Promise<string | null> {
    return await SecureStore.getItemAsync(this.REFRESH_TOKEN_KEY);
  }
  
  async setRefreshToken(token: string): Promise<void> {
    await SecureStore.setItemAsync(this.REFRESH_TOKEN_KEY, token);
  }
  
  async clearTokens(): Promise<void> {
    await SecureStore.deleteItemAsync(this.ACCESS_TOKEN_KEY);
    await SecureStore.deleteItemAsync(this.REFRESH_TOKEN_KEY);
  }
}

export default new TokenManager();
```

## 데이터 관리

### 로컬 데이터 저장 전략

| 데이터 유형 | 저장소 | 용도 |
|-----------|--------|------|
| **인증 토큰** | SecureStore | JWT 토큰 안전 저장 |
| **사용자 정보** | Zustand + SecureStore | 로그인 정보 유지 |
| **장바구니** | Zustand | 임시 장바구니 데이터 |
| **캐시 데이터** | React Query Cache | API 응답 캐싱 |
| **앱 설정** | AsyncStorage | 테마, 언어 등 설정 |

### 오프라인 지원

```typescript
// hooks/useNetworkStatus.ts
import NetInfo from '@react-native-community/netinfo';

export const useNetworkStatus = () => {
  const [isConnected, setIsConnected] = useState(true);
  
  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsConnected(state.isConnected ?? false);
    });
    
    return unsubscribe;
  }, []);
  
  return { isConnected };
};

// 오프라인 큐 관리
const offlineQueue = create((set, get) => ({
  queue: [],
  
  addToQueue: (request) => set((state) => ({
    queue: [...state.queue, request],
  })),
  
  processQueue: async () => {
    const { queue } = get();
    for (const request of queue) {
      try {
        await api(request);
      } catch (error) {
        console.error('Queue processing failed:', error);
      }
    }
    set({ queue: [] });
  },
}));
```

## 성능 최적화

### 1. 이미지 최적화

```typescript
// components/common/OptimizedImage.tsx
import { Image } from 'expo-image';

export const OptimizedImage = ({ source, ...props }) => {
  return (
    <Image
      source={source}
      placeholder={blurhash}
      contentFit="cover"
      transition={200}
      cachePolicy="memory-disk"
      {...props}
    />
  );
};
```

### 2. 리스트 가상화

```typescript
// components/product/VirtualizedProductList.tsx
import { FlashList } from '@shopify/flash-list';

export const VirtualizedProductList = ({ products }) => {
  return (
    <FlashList
      data={products}
      estimatedItemSize={200}
      renderItem={({ item }) => <ProductCard product={item} />}
      keyExtractor={(item) => item.id}
    />
  );
};
```

### 3. 메모이제이션

```typescript
// components/product/ProductCard.tsx
import { memo } from 'react';

export const ProductCard = memo(({ product, onPress }) => {
  return (
    <TouchableOpacity onPress={() => onPress(product)}>
      {/* 컴포넌트 내용 */}
    </TouchableOpacity>
  );
}, (prevProps, nextProps) => {
  return prevProps.product.id === nextProps.product.id;
});
```

### 4. 코드 스플리팅

```typescript
// app/(tabs)/products.tsx
import { lazy, Suspense } from 'react';

const ProductFilter = lazy(() => import('@/components/product/ProductFilter'));

export default function ProductsScreen() {
  return (
    <View>
      <Suspense fallback={<LoadingSpinner />}>
        <ProductFilter />
      </Suspense>
      {/* 나머지 컴포넌트 */}
    </View>
  );
}
```

## 배포 전략

### 환경 구성

| 환경 | 용도 | API URL |
|-----|------|---------|
| **Development** | 개발 | https://dev-api.byou.mesoft.kr |
| **Staging** | 테스트 | https://staging-api.byou.mesoft.kr |
| **Production** | 운영 | https://byou.mesoft.kr:3030/api |

### 빌드 설정

```json
// app.json
{
  "expo": {
    "name": "BYOU",
    "slug": "byou-app",
    "version": "1.0.0",
    "platforms": ["ios", "android"],
    "ios": {
      "bundleIdentifier": "com.byou.app",
      "buildNumber": "1"
    },
    "android": {
      "package": "com.byou.app",
      "versionCode": 1
    },
    "updates": {
      "enabled": true,
      "checkAutomatically": "ON_LOAD",
      "fallbackToCacheTimeout": 30000
    }
  }
}
```

### OTA 업데이트 전략

```typescript
// utils/updateManager.ts
import * as Updates from 'expo-updates';

export const checkForUpdates = async () => {
  if (!__DEV__) {
    try {
      const update = await Updates.checkForUpdateAsync();
      if (update.isAvailable) {
        await Updates.fetchUpdateAsync();
        Alert.alert(
          '업데이트 알림',
          '새로운 버전이 있습니다. 앱을 재시작하시겠습니까?',
          [
            { text: '나중에', style: 'cancel' },
            { text: '재시작', onPress: () => Updates.reloadAsync() },
          ]
        );
      }
    } catch (e) {
      console.error('Update check failed:', e);
    }
  }
};
```

## 트러블슈팅

### 자주 발생하는 문제

#### 1. Metro Bundler 캐시 문제
```bash
# 캐시 클리어
npx expo start -c
# 또는
rm -rf node_modules/.cache
```

#### 2. iOS 빌드 실패
```bash
# iOS 폴더 정리
cd ios && pod deintegrate && pod install
```

#### 3. Android Gradle 문제
```bash
# Gradle 캐시 정리
cd android && ./gradlew clean
```

#### 4. 타입 에러
```bash
# TypeScript 캐시 정리
rm -rf node_modules/.cache/typescript
npx tsc --noEmit
```

## 모니터링 및 분석

### 에러 모니터링 (Sentry)

```typescript
// app/_layout.tsx
import * as Sentry from 'sentry-expo';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  enableInExpoDevelopment: false,
  debug: __DEV__,
});
```

### 사용자 분석 (Google Analytics)

```typescript
// utils/analytics.ts
import Analytics from '@react-native-google-analytics/analytics';

export const trackEvent = (category: string, action: string, label?: string) => {
  Analytics.event(category, action, { label });
};

export const trackScreen = (screenName: string) => {
  Analytics.screen(screenName);
};
```

---

## 📚 관련 문서
- [프로젝트 개요](./PROJECT_OVERVIEW.md)
- [코딩 컨벤션](./CODING_CONVENTION.md)
- [API 문서](https://byou.mesoft.kr:3030/api/swaggerui/)

## 🔗 유용한 링크
- [React Native 공식 문서](https://reactnative.dev/docs/getting-started)
- [Expo 공식 문서](https://docs.expo.dev/)
- [TypeScript 핸드북](https://www.typescriptlang.org/docs/)
# BYOU B2B 오일 주문 관리 시스템 - 코딩 컨벤션

## 📋 목차
1. [기본 원칙](#기본-원칙)
2. [TypeScript 규칙](#typescript-규칙)
3. [React Native 규칙](#react-native-규칙)
4. [네이밍 컨벤션](#네이밍-컨벤션)
5. [파일 및 폴더 구조](#파일-및-폴더-구조)
6. [JSDoc 작성 규칙](#jsdoc-작성-규칙)
7. [테스트 작성 규칙](#테스트-작성-규칙)
8. [스타일링 규칙](#스타일링-규칙)
9. [Git 워크플로우](#git-워크플로우)
10. [코드 품질 도구](#코드-품질-도구)

## 기본 원칙

### 핵심 가치
1. **가독성 우선**: 코드는 작성하는 시간보다 읽는 시간이 더 많음
2. **일관성 유지**: 프로젝트 전체에서 동일한 스타일 적용
3. **문서화 필수**: 모든 함수와 컴포넌트에 JSDoc 작성
4. **테스트 필수**: 모든 기능에 대한 테스트 코드 작성
5. **단순함 추구**: 복잡한 해결책보다 단순한 해결책 선호

## TypeScript 규칙

### 타입 정의 규칙

#### Interface vs Type
```typescript
// ✅ Good - Interface 사용 (객체 타입, 확장 가능)
interface IUser {
  id: string;
  name: string;
  email: string;
}

interface IAdminUser extends IUser {
  role: 'admin';
  permissions: string[];
}

// ✅ Good - Type 사용 (Union, Intersection, Utility)
type TOrderStatus = 'pending' | 'confirmed' | 'shipped' | 'delivered';
type TApiResponse<T> = T | { error: string };
type TPartialUser = Partial<IUser>;

// ❌ Bad - 객체 타입에 type 사용
type User = {
  id: string;
  name: string;
};
```

#### 명시적 타입 선언
```typescript
// ✅ Good - 명시적 타입 선언
const fetchUser = async (id: string): Promise<IUser> => {
  const response = await api.get<IUser>(`/users/${id}`);
  return response.data;
};

// ❌ Bad - 타입 추론에만 의존
const fetchUser = async (id) => {
  const response = await api.get(`/users/${id}`);
  return response.data;
};
```

#### Enum 대신 Union Type
```typescript
// ✅ Good - Union Type 사용
type TPaymentMethod = 'card' | 'bank_transfer' | 'kakao_pay';

const processPayment = (method: TPaymentMethod) => {
  switch (method) {
    case 'card':
      // 처리 로직
      break;
  }
};

// ❌ Bad - Enum 사용
enum PaymentMethod {
  CARD = 'card',
  BANK_TRANSFER = 'bank_transfer',
}
```

### Strict Mode 설정

```json
// tsconfig.json
{
  "compilerOptions": {
    "strict": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true,
    "strictBindCallApply": true,
    "strictPropertyInitialization": true,
    "noImplicitAny": true,
    "noImplicitThis": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true
  }
}
```

## React Native 규칙

### 컴포넌트 작성 규칙

#### 함수형 컴포넌트
```typescript
// ✅ Good - 함수형 컴포넌트 + TypeScript
interface IProductCardProps {
  product: IProduct;
  onPress: (product: IProduct) => void;
  isLoading?: boolean;
}

/**
 * 상품 카드 컴포넌트
 * @param props - 컴포넌트 속성
 * @returns 상품 카드 UI
 */
export const ProductCard: React.FC<IProductCardProps> = ({ 
  product, 
  onPress, 
  isLoading = false 
}) => {
  return (
    <TouchableOpacity 
      onPress={() => onPress(product)}
      disabled={isLoading}
    >
      <View className="p-4 bg-white rounded-lg shadow-sm">
        <Text className="text-lg font-bold">{product.name}</Text>
        <Text className="text-sm text-gray-600">{product.price}원</Text>
      </View>
    </TouchableOpacity>
  );
};

// ❌ Bad - 클래스 컴포넌트
class ProductCard extends React.Component {
  render() {
    return <View />;
  }
}
```

#### 커스텀 훅
```typescript
// ✅ Good - 커스텀 훅
/**
 * 상품 목록 조회 훅
 * @param categoryId - 카테고리 ID
 * @returns 상품 목록과 로딩 상태
 */
export const useProducts = (categoryId?: string) => {
  const [products, setProducts] = useState<IProduct[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      try {
        const data = await productService.getProducts({ categoryId });
        setProducts(data);
      } catch (err) {
        setError(err as Error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, [categoryId]);

  return { products, isLoading, error };
};

// ❌ Bad - use prefix 없음
export const getProducts = () => {
  // ...
};
```

### Props 및 State 관리

```typescript
// ✅ Good - Props 구조 분해 할당
const UserProfile: React.FC<IUserProfileProps> = ({ 
  user, 
  onEdit, 
  onDelete 
}) => {
  return <View />;
};

// ❌ Bad - props 직접 사용
const UserProfile = (props: IUserProfileProps) => {
  return <View>{props.user.name}</View>;
};

// ✅ Good - State 업데이트
const [user, setUser] = useState<IUser | null>(null);

// 함수형 업데이트 (이전 상태 참조)
setUser(prevUser => ({
  ...prevUser,
  name: 'New Name'
}));

// ❌ Bad - 직접 수정
user.name = 'New Name'; // 절대 금지!
setUser(user);
```

## 네이밍 컨벤션

### 일반 규칙

| 유형 | 규칙 | 예시 |
|------|------|------|
| **컴포넌트** | PascalCase | `ProductCard`, `OrderSummary` |
| **함수/변수** | camelCase | `getUserData`, `isLoading` |
| **상수** | UPPER_SNAKE_CASE | `API_BASE_URL`, `MAX_RETRY_COUNT` |
| **타입/인터페이스** | PascalCase with Prefix | `IUser`, `TOrderStatus` |
| **훅** | camelCase with 'use' | `useAuth`, `useProducts` |
| **이벤트 핸들러** | 'handle' prefix | `handleSubmit`, `handlePress` |
| **boolean 변수** | 'is/has/should' prefix | `isLoading`, `hasError`, `shouldUpdate` |

### 파일 네이밍

```
components/
  ProductCard.tsx         # 컴포넌트 - PascalCase
  ProductCard.test.tsx    # 테스트 파일
  
hooks/
  useAuth.ts             # 훅 - camelCase with 'use'
  useAuth.test.ts
  
services/
  auth.service.ts        # 서비스 - camelCase with '.service'
  auth.service.test.ts
  
utils/
  formatDate.ts          # 유틸리티 - camelCase
  formatDate.test.ts
  
types/
  user.types.ts          # 타입 정의 - camelCase with '.types'
```

## 파일 및 폴더 구조

### 컴포넌트 폴더 구조

```
components/
  common/                 # 공통 컴포넌트
    Button/
      Button.tsx         # 컴포넌트 파일
      Button.test.tsx    # 테스트 파일
      Button.types.ts    # 타입 정의
      index.ts           # 익스포트
    Input/
    Modal/
    
  product/               # 도메인별 컴포넌트
    ProductCard/
    ProductList/
    
  order/
    OrderCard/
    OrderSummary/
```

### Feature 모듈 구조

```
features/
  auth/                  # 인증 기능 모듈
    components/          # 기능별 컴포넌트
      LoginForm.tsx
      SocialLoginButton.tsx
    hooks/              # 기능별 훅
      useAuth.ts
      useSocialLogin.ts
    services/           # API 서비스
      auth.service.ts
    types/              # 타입 정의
      auth.types.ts
    utils/              # 유틸리티
      tokenManager.ts
    index.ts            # 공개 API
```

### Import 순서

```typescript
// 1. React/React Native
import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

// 2. 외부 라이브러리
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

// 3. 내부 모듈 (절대 경로)
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/common/Button';
import { productService } from '@/services/product.service';

// 4. 상대 경로 모듈
import { formatPrice } from './utils';
import type { IProductCardProps } from './types';

// 5. 스타일/에셋
import './styles.css';
```

## JSDoc 작성 규칙

### 필수 작성 대상
- ✅ 모든 함수
- ✅ 모든 컴포넌트
- ✅ 모든 클래스
- ✅ 모든 타입/인터페이스
- ✅ 모든 커스텀 훅

### JSDoc 템플릿

#### 함수
```typescript
/**
 * 주문을 생성합니다
 * @description 장바구니 아이템을 기반으로 새로운 주문을 생성하고 결제를 진행합니다
 * @param {IOrderCreateParams} params - 주문 생성 파라미터
 * @param {string} params.shopId - 매장 ID
 * @param {ICartItem[]} params.items - 주문 아이템 목록
 * @param {string} [params.memo] - 배송 메모 (선택)
 * @returns {Promise<IOrder>} 생성된 주문 정보
 * @throws {ValidationError} 파라미터 검증 실패 시
 * @throws {ApiError} API 호출 실패 시
 * @example
 * const order = await createOrder({
 *   shopId: 'shop123',
 *   items: cartItems,
 *   memo: '부재 시 경비실에 맡겨주세요'
 * });
 */
export const createOrder = async (params: IOrderCreateParams): Promise<IOrder> => {
  // 구현
};
```

#### 컴포넌트
```typescript
/**
 * 상품 목록 컴포넌트
 * @description 카테고리별로 필터링된 상품 목록을 표시합니다
 * @param {IProductListProps} props - 컴포넌트 속성
 * @param {IProduct[]} props.products - 표시할 상품 목록
 * @param {boolean} [props.isLoading=false] - 로딩 상태
 * @param {(product: IProduct) => void} props.onProductPress - 상품 선택 이벤트 핸들러
 * @returns {JSX.Element} 상품 목록 UI
 * @example
 * <ProductList
 *   products={products}
 *   isLoading={isLoading}
 *   onProductPress={handleProductPress}
 * />
 */
export const ProductList: React.FC<IProductListProps> = ({
  products,
  isLoading = false,
  onProductPress
}) => {
  // 구현
};
```

#### 타입/인터페이스
```typescript
/**
 * 사용자 정보 인터페이스
 * @interface IUser
 * @property {string} id - 사용자 고유 ID
 * @property {string} email - 이메일 주소
 * @property {string} name - 사용자 이름
 * @property {string} [phone] - 전화번호 (선택)
 * @property {IShop[]} shops - 운영 매장 목록
 * @property {Date} createdAt - 생성 일시
 */
interface IUser {
  id: string;
  email: string;
  name: string;
  phone?: string;
  shops: IShop[];
  createdAt: Date;
}
```

## 테스트 작성 규칙

### 테스트 필수 대상
- ✅ 모든 API 서비스
- ✅ 모든 컴포넌트
- ✅ 모든 페이지
- ✅ 모든 커스텀 훅
- ✅ 모든 유틸리티 함수
- ✅ 중요 비즈니스 로직

### 테스트 파일 위치
```
components/
  Button/
    Button.tsx
    Button.test.tsx      # 같은 폴더에 위치
    
services/
  auth.service.ts
  auth.service.test.ts   # 같은 폴더에 위치
```

### 테스트 템플릿

#### 컴포넌트 테스트
```typescript
// Button.test.tsx
import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import { Button } from './Button';

describe('Button 컴포넌트', () => {
  it('렌더링이 정상적으로 되어야 한다', () => {
    const { getByText } = render(
      <Button title="클릭하세요" onPress={jest.fn()} />
    );
    
    expect(getByText('클릭하세요')).toBeTruthy();
  });
  
  it('클릭 시 onPress 핸들러가 호출되어야 한다', () => {
    const onPressMock = jest.fn();
    const { getByText } = render(
      <Button title="클릭하세요" onPress={onPressMock} />
    );
    
    fireEvent.press(getByText('클릭하세요'));
    expect(onPressMock).toHaveBeenCalledTimes(1);
  });
  
  it('disabled 상태에서는 클릭이 되지 않아야 한다', () => {
    const onPressMock = jest.fn();
    const { getByText } = render(
      <Button title="클릭하세요" onPress={onPressMock} disabled />
    );
    
    fireEvent.press(getByText('클릭하세요'));
    expect(onPressMock).not.toHaveBeenCalled();
  });
  
  it('로딩 중일 때는 로딩 인디케이터가 표시되어야 한다', () => {
    const { getByTestId } = render(
      <Button title="클릭하세요" onPress={jest.fn()} isLoading />
    );
    
    expect(getByTestId('loading-indicator')).toBeTruthy();
  });
});
```

#### API 서비스 테스트
```typescript
// auth.service.test.ts
import { authService } from './auth.service';
import api from '@/services/api';

jest.mock('@/services/api');

describe('AuthService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });
  
  describe('login', () => {
    it('정상적으로 로그인이 되어야 한다', async () => {
      const mockResponse = {
        data: {
          user: { id: '1', name: '김사장' },
          accessToken: 'access-token',
          refreshToken: 'refresh-token'
        }
      };
      
      (api.post as jest.Mock).mockResolvedValue(mockResponse);
      
      const result = await authService.login({
        email: 'test@test.com',
        password: 'password123'
      });
      
      expect(api.post).toHaveBeenCalledWith('/auth/login', {
        email: 'test@test.com',
        password: 'password123'
      });
      expect(result).toEqual(mockResponse.data);
    });
    
    it('잘못된 인증 정보로 로그인 시 에러가 발생해야 한다', async () => {
      const mockError = new Error('Invalid credentials');
      (api.post as jest.Mock).mockRejectedValue(mockError);
      
      await expect(
        authService.login({
          email: 'wrong@test.com',
          password: 'wrong'
        })
      ).rejects.toThrow('Invalid credentials');
    });
  });
});
```

#### 커스텀 훅 테스트
```typescript
// useAuth.test.tsx
import { renderHook, act } from '@testing-library/react-native';
import { useAuth } from './useAuth';

describe('useAuth 훅', () => {
  it('초기 상태가 올바르게 설정되어야 한다', () => {
    const { result } = renderHook(() => useAuth());
    
    expect(result.current.isAuthenticated).toBe(false);
    expect(result.current.user).toBeNull();
  });
  
  it('로그인 후 상태가 업데이트되어야 한다', async () => {
    const { result } = renderHook(() => useAuth());
    
    await act(async () => {
      await result.current.login('test@test.com', 'password');
    });
    
    expect(result.current.isAuthenticated).toBe(true);
    expect(result.current.user).not.toBeNull();
  });
});
```

### 테스트 커버리지 목표
- 전체: 70% 이상
- 핵심 비즈니스 로직: 90% 이상
- 유틸리티 함수: 100%

## 스타일링 규칙

### NativeWind (Tailwind CSS) 사용

#### 기본 규칙
```typescript
// ✅ Good - 유틸리티 클래스 사용
<View className="flex-1 p-4 bg-white">
  <Text className="text-lg font-bold text-gray-900">제목</Text>
  <Text className="mt-2 text-sm text-gray-600">설명</Text>
</View>

// ❌ Bad - 인라인 스타일
<View style={{ flex: 1, padding: 16, backgroundColor: 'white' }}>
  <Text style={{ fontSize: 18, fontWeight: 'bold' }}>제목</Text>
</View>
```

#### 반응형 디자인 (모바일/태블릿)
```typescript
// ✅ Good - 반응형 클래스
<View className="p-4 md:p-8">
  <Text className="text-base md:text-lg">
    모바일에서는 16px, 태블릿에서는 18px
  </Text>
  <View className="flex-col md:flex-row">
    <View className="w-full md:w-1/2">왼쪽</View>
    <View className="w-full md:w-1/2">오른쪽</View>
  </View>
</View>

// Breakpoints
// 기본 (모바일): 0px - 767px
// md (태블릿): 768px 이상
```

#### 색상 시스템
```typescript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#FFF9E6',
          100: '#FFF3CD',
          500: '#D4AF37',  // BYOU 골드
          600: '#B8941F',
          700: '#9C7A0F',
        },
        gray: {
          50: '#FAFAFA',
          100: '#F5F5F5',
          900: '#212121',
        }
      }
    }
  }
};

// 사용 예시
<Button className="bg-primary-500 text-white" />
<Text className="text-gray-900">본문 텍스트</Text>
```

## Git 워크플로우

### 브랜치 전략

```
main (production)
  ├── develop (개발)
  │   ├── feature/order-list (기능 개발)
  │   ├── feature/social-login
  │   └── fix/cart-calculation (버그 수정)
  └── hotfix/critical-bug (긴급 수정)
```

### 커밋 메시지 규칙

```bash
# 형식
<type>: <subject>

<body>

<footer>

# 타입
feat: 새로운 기능 추가
fix: 버그 수정
docs: 문서 수정
style: 코드 포맷팅, 세미콜론 누락 등
refactor: 코드 리팩토링
test: 테스트 추가 또는 수정
chore: 빌드 작업, 패키지 매니저 설정 등
release: 버전 릴리즈

# 예시
feat: 카카오 소셜 로그인 기능 추가

- OAuth 2.0 인증 플로우 구현
- 카카오 SDK 연동
- 토큰 저장 및 갱신 로직 추가

Closes #123
```

### 브랜치 네이밍
```bash
feature/issue-number-description  # feature/123-add-kakao-login
fix/issue-number-description      # fix/456-cart-total-calculation
hotfix/description                # hotfix/payment-crash
release/version                   # release/1.2.0
```

## 코드 품질 도구

### ESLint 설정

```javascript
// .eslintrc.js
module.exports = {
  root: true,
  extends: [
    '@react-native',
    'plugin:@typescript-eslint/recommended',
    'plugin:react/recommended',
    'plugin:react-hooks/recommended',
  ],
  parser: '@typescript-eslint/parser',
  plugins: ['@typescript-eslint', 'react', 'react-native'],
  rules: {
    'no-console': ['warn', { allow: ['warn', 'error'] }],
    'no-unused-vars': 'off',
    '@typescript-eslint/no-unused-vars': ['error'],
    '@typescript-eslint/explicit-function-return-type': ['error'],
    '@typescript-eslint/no-explicit-any': 'error',
    'react/prop-types': 'off',
    'react-native/no-inline-styles': 'error',
    'react-hooks/rules-of-hooks': 'error',
    'react-hooks/exhaustive-deps': 'warn',
  },
};
```

### Prettier 설정

```json
// .prettierrc
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "useTabs": false,
  "trailingComma": "es5",
  "printWidth": 100,
  "bracketSpacing": true,
  "jsxBracketSameLine": false,
  "arrowParens": "always",
  "endOfLine": "lf"
}
```

### Husky + Lint-staged

```json
// package.json
{
  "husky": {
    "hooks": {
      "pre-commit": "lint-staged",
      "commit-msg": "commitlint -E HUSKY_GIT_PARAMS"
    }
  },
  "lint-staged": {
    "*.{ts,tsx}": [
      "eslint --fix",
      "prettier --write",
      "jest --bail --findRelatedTests"
    ]
  }
}
```

### VSCode 설정

```json
// .vscode/settings.json
{
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "[typescript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[typescriptreact]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "typescript.tsdk": "node_modules/typescript/lib",
  "editor.rulers": [100],
  "files.exclude": {
    "**/.git": true,
    "**/.DS_Store": true,
    "**/node_modules": true,
    "**/.jest": true
  }
}
```

### 추천 VSCode 확장

```json
// .vscode/extensions.json
{
  "recommendations": [
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode",
    "ms-vscode.vscode-typescript-tsd",
    "bradlc.vscode-tailwindcss",
    "dsznajder.es7-react-js-snippets",
    "orta.vscode-jest",
    "formulahendry.auto-rename-tag",
    "usernamehw.errorlens"
  ]
}
```

## 코드 리뷰 체크리스트

### 기능 구현
- [ ] 요구사항을 모두 충족하는가?
- [ ] 엣지 케이스를 고려했는가?
- [ ] 에러 처리가 적절한가?

### 코드 품질
- [ ] TypeScript 타입이 적절히 정의되었는가?
- [ ] JSDoc이 작성되었는가?
- [ ] 네이밍이 명확하고 일관성 있는가?
- [ ] 불필요한 코드나 주석이 없는가?

### 테스트
- [ ] 테스트 코드가 작성되었는가?
- [ ] 테스트 커버리지가 충분한가?
- [ ] 엣지 케이스 테스트가 있는가?

### 성능
- [ ] 불필요한 리렌더링이 없는가?
- [ ] 메모이제이션이 적절히 사용되었는가?
- [ ] 비동기 처리가 효율적인가?

### 보안
- [ ] 민감한 정보가 노출되지 않는가?
- [ ] 입력값 검증이 적절한가?
- [ ] 인증/인가 처리가 올바른가?

---

## 📚 관련 문서
- [프로젝트 개요](./PROJECT_OVERVIEW.md)
- [기술 아키텍처](./ARCHITECTURE.md)
- [API 문서](https://byou.mesoft.kr:3030/api/swaggerui/)

## 🔗 참고 자료
- [TypeScript 핸드북](https://www.typescriptlang.org/docs/)
- [React Native 스타일 가이드](https://github.com/airbnb/javascript/tree/master/react)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [Jest 공식 문서](https://jestjs.io/docs/getting-started)
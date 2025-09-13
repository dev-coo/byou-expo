# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 개요
BYOU는 B2B 식용유 주문 관리 시스템으로, 프랜차이즈 점주들이 식용유를 직접 구매할 수 있는 React Native 모바일 앱입니다. 노랑통닭, 쌀통닭, 정상카츠 프랜차이즈 대상으로 약 3,000개 매장을 지원합니다.

## 개발 명령어

### 개발 서버 실행
```bash
# Expo 개발 서버 시작
pnpm start

# 플랫폼별 실행
pnpm ios      # iOS 시뮬레이터
pnpm android  # Android 에뮬레이터
pnpm web      # 웹 브라우저
```

### 패키지 관리
```bash
# pnpm을 사용합니다 (package.json에 설정됨)
pnpm install    # 의존성 설치
pnpm add [package-name]    # 패키지 추가
```

### 테스트 실행
```bash
# 테스트 프레임워크 설정 필요
# Jest와 React Native Testing Library 사용 예정

# 단위 테스트 실행
pnpm test

# 테스트 커버리지 확인
pnpm test:coverage

# 특정 파일 테스트
pnpm test [파일명]

# Watch 모드로 테스트 실행
pnpm test:watch
```

### 코드 품질 검사
```bash
# TypeScript 타입 체크
pnpm typecheck

# ESLint 린팅
pnpm lint

# Prettier 포맷팅
pnpm format

# 린팅 자동 수정
pnpm lint:fix
```

## 핵심 아키텍처

### 기술 스택
- **프레임워크**: React Native 0.81.4 + Expo 54.0.6
- **언어**: TypeScript (strict mode 활성화)
- **상태 관리**:
  - Zustand (전역 상태)
  - React Query (서버 상태)
  - React Hook Form (폼 상태)
- **스타일링**: NativeWind (Tailwind CSS for React Native)
- **라우팅**: Expo Router (파일 기반 라우팅)
- **테스팅**: Jest + React Native Testing Library (설정 예정)

### API 통신
- **백엔드 API**: https://byou.mesoft.kr:3030/api
- **Swagger 문서**: https://byou.mesoft.kr:3030/api/swaggerui/
- Axios를 사용하여 HTTP 통신
- 모든 API 응답은 Zod로 런타임 타입 검증

### 프로젝트 구조 (계획)
```
app/                    # Expo Router 라우팅
├── (auth)/            # 인증 관련 페이지
├── (tabs)/            # 메인 탭 네비게이션
└── _layout.tsx        # 루트 레이아웃

src/
├── components/        # 재사용 가능한 컴포넌트
├── hooks/            # 커스텀 훅
├── services/         # API 서비스
├── stores/           # Zustand 스토어
├── types/            # TypeScript 타입 정의
└── utils/            # 유틸리티 함수

__tests__/            # 테스트 파일
├── components/       # 컴포넌트 테스트
├── hooks/           # 커스텀 훅 테스트
├── services/        # API 서비스 테스트
└── utils/           # 유틸리티 함수 테스트
```

## 테스트 전략

### 테스트 구조
```typescript
// 컴포넌트 테스트 예시
describe('OrderCard', () => {
  it('should render order information correctly', () => {
    // Given
    const order = mockOrder();

    // When
    const { getByText } = render(<OrderCard order={order} />);

    // Then
    expect(getByText(order.productName)).toBeTruthy();
  });
});
```

### 테스트 작성 규칙
1. **테스트 파일 위치**: `__tests__` 디렉토리 또는 컴포넌트와 같은 위치에 `.test.tsx` 파일
2. **테스트 구조**: Given-When-Then 패턴 사용
3. **모킹**: API 호출은 반드시 모킹
4. **커버리지 목표**: 핵심 비즈니스 로직 80% 이상
5. **테스트 우선순위**:
   - 비즈니스 크리티컬 기능
   - 재사용 컴포넌트
   - 유틸리티 함수
   - 커스텀 훅

### 테스트 유형
- **단위 테스트**: 개별 함수, 컴포넌트
- **통합 테스트**: API 서비스, 상태 관리
- **E2E 테스트**: Detox 사용 (추후 설정)

## 코딩 컨벤션

### 네이밍 규칙
- **인터페이스**: `I` 접두사 (예: `IUser`, `IOrder`)
- **타입**: `T` 접두사 (예: `TOrderStatus`, `TApiResponse`)
- **컴포넌트**: PascalCase (예: `OrderCard`, `UserProfile`)
- **함수/변수**: camelCase (예: `fetchUser`, `isLoading`)
- **상수**: UPPER_SNAKE_CASE (예: `API_BASE_URL`)
- **테스트 파일**: `*.test.ts(x)` 또는 `*.spec.ts(x)`

### TypeScript 규칙
- Interface는 객체 타입에, Type은 Union/Intersection에 사용
- 명시적 타입 선언 필수
- Enum 대신 Union Type 사용
- 모든 함수에 반환 타입 명시

### React Native 규칙
- 함수형 컴포넌트와 hooks 사용
- 컴포넌트당 하나의 파일
- JSDoc으로 props 문서화
- 조건부 렌더링은 삼항 연산자 사용

### 문서화
프로젝트 문서는 `/docs` 디렉토리에 있습니다:
- `PROJECT_OVERVIEW.md`: 비즈니스 요구사항과 기능 명세
- `ARCHITECTURE.md`: 기술 아키텍처와 설계 결정
- `CODING_CONVENTION.md`: 상세한 코딩 규칙

## 주요 기능 (MVP)
1. **회원 관리**: 소셜 로그인 (Google, Apple, Naver, Kakao)
2. **매장 관리**: 최대 5개 매장 등록 및 관리
3. **상품 주문**: 카테고리별 상품 조회, 장바구니, 주문 생성
4. **간편 기능**: 재주문, 즐겨찾기

## 중요 제약사항
- B2B 전용 (일반 소비자 사용 불가)
- 최소 주문 금액: 50만원
- 결제: 후불 및 계좌이체만 지원
- 배송: 전국 (도서산간 제외)
- 자 이제부터 내가 수정을 지시하면 해당 지시사항에 대해 .claude 폴더에 지시사항에 해당하는 케밥케이스 브랜치명 규칙으로 내 요구사항을 다시 정리해 
해당 요구사항으로 나와 여러번 의사소통을 나눈 후 진행하라고 하면 해당 요구사항을 수정 또는 진행하기 위한 방법론을 및 수정할 코드들을 정리해서 나에게 보고해
마지막으로 해당 내용에 대해서 여러번 정리하고 컨펌을 하면 직접 수행하는거야
- 요구사항, 확인, 진행 문서를 위한 문서들은 케밥 케이스로 된 브랜치 네이밍 규칙에 따라 "폴더" 를 만들어서 그 안에 문서를 넣어
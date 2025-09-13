# 메인 화면 레이아웃 리팩토링

## 브랜치명
`refactor-main-screen-layout`

## 요구사항 정리

### 1. 메인 화면 구성 요소 (3개만)
- **주문 내역 섹션** (상태별 동적 변경)
- **공지사항 섹션**
- **광고 배너 섹션**
- ❌ 제거: 프로젝트 설명 배너, 프랜차이즈 카테고리, 인기 상품, 서비스 특징 등

### 2. 주문 내역 섹션 - 상태별 UI

#### 2.1 비로그인 상태
- "상품 보기" 버튼 표시
- 클릭 시 → 상품 탭(orders)으로 이동

#### 2.2 로그인 상태 - 주문 이력 없음
- "첫 주문을 해보세요" 문구
- "전체 상품 보기" 버튼
- 클릭 시 → 상품 탭으로 이동

#### 2.3 로그인 상태 - 주문 이력 있음 (진행 중인 주문 없음)
- "빠른 주문" 기능 제공
  - 최근 주문 재주문 버튼
  - 자주 주문한 상품 리스트

#### 2.4 로그인 상태 - 진행 중인 주문 있음
- 주문 상태 표시
  - 접수중 (PENDING)
  - 접수완료 (CONFIRMED)
  - 배송중 (SHIPPING)
  - 배송완료 (DELIVERED)
- 주문 번호, 예상 도착 시간 등 표시

### 3. 공지사항 섹션
- 최신 공지 2-3개 표시
- "전체 보기" 링크 → `/notices` 페이지로 이동

### 4. 광고 배너 섹션
- 이미지 캐러셀 또는 단일 배너
- 프로모션, 이벤트 정보
- "전체 보기" → `/promotions` 페이지로 이동

### 5. 추가 페이지
- **공지사항 전체보기 페이지** (`/notices`)
  - 공지사항 목록
  - 상세보기 기능
- **프로모션/광고 전체보기 페이지** (`/promotions`)
  - 진행 중인 이벤트/프로모션 목록

## 기술적 고려사항

### 데이터 저장 방식
- **주문 이력**: 로컬 스토리지 (AsyncStorage/SecureStore)에 저장 예정
- **현재**: Mock 데이터로 구현
- **공지사항/광고**: Mock 데이터

### Mock 데이터 구조
```typescript
interface IOrder {
  id: string;
  orderNumber: string;
  status: 'PENDING' | 'CONFIRMED' | 'SHIPPING' | 'DELIVERED';
  orderedAt: Date;
  expectedDelivery?: Date;
  items: IOrderItem[];
  totalAmount: number;
}

interface IOrderItem {
  id: string;
  productName: string;
  quantity: number;
  price: number;
}

interface INotice {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
  isImportant: boolean;
}

interface IBanner {
  id: string;
  imageUrl: string;
  linkUrl?: string;
  title: string;
  description?: string;
}
```

## 구현 계획

### Phase 1: 기존 화면 정리
1. 메인 화면에서 불필요한 섹션 제거
2. 컴포넌트 구조 단순화

### Phase 2: 새로운 컴포넌트 생성
1. **컴포넌트 분리**
   - `OrderStatusSection`: 주문 상태별 UI
   - `NoticeSection`: 공지사항 미리보기
   - `BannerSection`: 광고 배너

2. **새 페이지 생성**
   - `app/notices.tsx`: 공지사항 전체보기
   - `app/promotions.tsx`: 프로모션/광고 전체보기

### Phase 3: Mock 데이터 및 상태 관리
1. **Mock 데이터 생성**
   - `src/mocks/orders.ts`
   - `src/mocks/notices.ts`
   - `src/mocks/banners.ts`

2. **상태 관리 (Zustand)**
   - `src/stores/orderStore.ts`: 주문 관련 상태

### Phase 4: 스타일링
- 깔끔하고 비즈니스적인 UI
- 상태별 시각적 구분
- 일관된 디자인 시스템 적용

## UI/UX 세부사항

### 주문 상태 표시 방식
- 카드 형태로 표시
- 상태별 색상 구분 (진행 중: 노란색, 완료: 초록색)
- 프로그레스 인디케이터 포함

### 공지사항 표시
- 중요 공지는 상단에 아이콘과 함께 강조
- 최대 3개까지 표시
- 제목과 날짜만 간단히 표시

### 광고 배너
- 자동 슬라이드 (5초 간격)
- 수동 스와이프 가능
- 인디케이터 표시
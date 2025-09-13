# 메인 화면 리팩토링 - 구현 문서

## 📝 변경 사항 요약

### 현재 메인 화면 구조
- 환영 배너 (로고, 소개 텍스트)
- 빠른 주문 버튼
- 프랜차이즈 카테고리
- 인기 상품
- 서비스 특징
- 로그인 유도 배너

### 변경 후 메인 화면 구조
- ✅ **주문 상태 섹션** (동적 UI)
- ✅ **공지사항 섹션**
- ✅ **광고 배너 섹션**
- ❌ 나머지 모두 제거

### UI 변경 Before & After
```
Before:                         After:
┌────────────────┐             ┌────────────────┐
│  🟡 BYOU 로고  │             │ 📦 주문 상태   │
│  빠른 주문하기 │             │ (동적 변경)    │
│  프랜차이즈    │             ├────────────────┤
│  인기상품      │     →       │ 📢 공지사항    │
│  서비스 특징   │             │ [전체보기>]    │
│  로그인하세요  │             ├────────────────┤
└────────────────┘             │ 🎯 광고 배너   │
                               │ ● ○ ○          │
                               └────────────────┘
```

### 주문 상태별 UI (4가지)

| 상태 | UI 표시 |
|------|---------|
| **비로그인** | "상품 보기" 버튼 → 주문 탭 이동 |
| **로그인 + 주문 없음** | "첫 주문을 해보세요!" + 상품 보기 버튼 |
| **로그인 + 주문 있음** | 빠른 재주문 (최근 주문 상품 목록) |
| **로그인 + 진행중 주문** | 주문 추적 (상태 프로그레스 바) |

---

## 🛠 구현 계획

### 1. 파일 구조

#### 수정할 파일
- `app/(tabs)/index.tsx` - 메인 화면 전면 리팩토링

#### 새로 생성할 파일
```
src/
├── types/
│   └── index.ts                    # IOrder, INotice, IBanner 타입
├── mocks/
│   ├── orders.ts                   # 주문 Mock 데이터
│   ├── notices.ts                  # 공지사항 Mock 데이터
│   └── banners.ts                  # 광고 배너 Mock 데이터
├── stores/
│   └── orderStore.ts               # Zustand 주문 상태 관리
└── components/
    ├── home/
    │   ├── OrderStatusSection.tsx   # 주문 상태 섹션
    │   ├── NoticeSection.tsx        # 공지사항 섹션
    │   └── BannerSection.tsx        # 광고 배너 섹션
    └── common/
        └── Carousel.tsx             # 캐러셀 컴포넌트

app/
├── notices.tsx                      # 공지사항 전체보기
└── promotions.tsx                   # 프로모션 전체보기
```

### 2. 데이터 구조

#### 타입 정의
```typescript
// src/types/index.ts
export interface IOrder {
  id: string;
  orderNumber: string;
  status: 'PENDING' | 'CONFIRMED' | 'SHIPPING' | 'DELIVERED';
  orderedAt: Date;
  expectedDelivery?: Date;
  items: IOrderItem[];
  totalAmount: number;
}

export interface IOrderItem {
  id: string;
  productName: string;
  quantity: number;
  price: number;
}

export interface INotice {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
  isImportant: boolean;
}

export interface IBanner {
  id: string;
  imageUrl: string;
  linkUrl?: string;
  title: string;
  description?: string;
}
```

#### Zustand Store
```typescript
// src/stores/orderStore.ts
interface OrderState {
  orders: IOrder[];
  currentOrder: IOrder | null;
  setOrders: (orders: IOrder[]) => void;
  setCurrentOrder: (order: IOrder | null) => void;
  getRecentOrder: () => IOrder | null;
}
```

### 3. 컴포넌트 구현

#### OrderStatusSection 로직
```typescript
const OrderStatusSection = () => {
  const { isAuthenticated } = useAuth();
  const { orders, currentOrder } = useOrderStore();

  if (!isAuthenticated) {
    return <GuestView />;              // "상품 보기" 버튼
  }

  if (!orders || orders.length === 0) {
    return <FirstOrderPrompt />;       // "첫 주문을 해보세요"
  }

  if (currentOrder) {
    return <OrderTracker order={currentOrder} />; // 주문 추적
  }

  return <QuickReorder lastOrder={orders[0]} />;  // 빠른 재주문
};
```

#### 주문 상태 UI 예시
```
진행중 주문:                    빠른 재주문:
┌─────────────────┐            ┌─────────────────┐
│ 📦 주문 #2024-001│            │ 🔄 빠른 주문     │
│                 │            │                 │
│ 🚚 배송중       │            │ 최근: 01.15     │
│ ━━━━━●━━        │            │ • 대두유 x2     │
│                 │            │ • 카놀라유 x1   │
│ 오늘 3시 도착   │            │ [재주문하기]    │
└─────────────────┘            └─────────────────┘
```

### 4. Mock 데이터 예시

```typescript
// src/mocks/orders.ts
export const mockOrders: IOrder[] = [
  {
    id: '1',
    orderNumber: '2024-001',
    status: 'SHIPPING',
    orderedAt: new Date('2024-01-15'),
    expectedDelivery: new Date('2024-01-16'),
    items: [
      { id: '1', productName: '프리미엄 대두유 18L', quantity: 2, price: 45000 },
      { id: '2', productName: '카놀라유 18L', quantity: 1, price: 38000 }
    ],
    totalAmount: 128000
  }
];

// src/mocks/notices.ts
export const mockNotices: INotice[] = [
  {
    id: '1',
    title: '설 연휴 배송 안내',
    content: '설 연휴 기간 배송 일정 안내드립니다.',
    createdAt: new Date('2024-01-20'),
    isImportant: true
  }
];

// src/mocks/banners.ts
export const mockBanners: IBanner[] = [
  {
    id: '1',
    imageUrl: 'https://via.placeholder.com/350x150',
    title: '신년 특별 할인',
    description: '최대 20% 할인'
  }
];
```

### 5. 스타일링 전략

#### 색상 체계
- **주문 상태별 색상**
  - PENDING: `#FFC107` (노란색)
  - CONFIRMED: `#2196F3` (파란색)
  - SHIPPING: `#FF9800` (주황색)
  - DELIVERED: `#4CAF50` (초록색)

#### 레이아웃
- 섹션 간격: 20px
- 카드 패딩: 16px
- 그림자 효과: elevation 3

### 6. 구현 순서 및 체크리스트

| 순서 | 작업 | 예상 시간 | 완료 |
|-----|------|----------|------|
| 1 | 타입 정의 (`src/types/index.ts`) | 10분 | [ ] |
| 2 | Mock 데이터 생성 (`src/mocks/*.ts`) | 15분 | [ ] |
| 3 | Zustand Store 설정 (`src/stores/orderStore.ts`) | 15분 | [ ] |
| 4 | OrderStatusSection 구현 | 30분 | [ ] |
| 5 | NoticeSection 구현 | 15분 | [ ] |
| 6 | BannerSection 구현 | 20분 | [ ] |
| 7 | 메인 화면 리팩토링 | 30분 | [ ] |
| 8 | 공지사항 페이지 생성 | 15분 | [ ] |
| 9 | 프로모션 페이지 생성 | 15분 | [ ] |
| 10 | 스타일링 및 테스트 | 30분 | [ ] |

**총 예상 시간: 2시간 45분**

### 7. 테스트 시나리오

#### 주문 상태별 테스트
- [ ] 비로그인 → 상품 보기 버튼 표시
- [ ] 로그인 후 → 주문 없음 UI 표시
- [ ] Mock 주문 추가 → 빠른 재주문 UI 표시
- [ ] 진행중 주문 설정 → 주문 추적 UI 표시

#### 네비게이션 테스트
- [ ] 공지사항 전체보기 → `/notices` 이동
- [ ] 프로모션 전체보기 → `/promotions` 이동
- [ ] 상품 보기 → 주문 탭 이동

### 8. 주의사항

⚠️ **기존 코드 백업**: 메인 화면 전면 수정이므로 백업 필요
⚠️ **AuthContext 유지**: 인증 로직은 그대로 사용
⚠️ **Mock 데이터**: 추후 API 연동시 쉽게 교체 가능하도록 구조화
⚠️ **로컬 스토리지**: 현재는 Mock, 추후 AsyncStorage 구현 예정
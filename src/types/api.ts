// API 공통 응답 타입
export interface ApiResponse<T = any> {
  data: T;
  err_message?: string;
  response_time_ms?: number;
  status?: 'SUCCESS' | 'ERROR';
  timestamp?: string;
}

// 공통 에러 응답
export interface CommonErrorResponse {
  error: string;
  message: string;
}

// ==================== 인증 관련 ====================
export interface LoginCheckSuccessResponse {
  valid: boolean;
  user_id?: string;
  message: string;
}

export interface SocialLoginRequest {
  provider: 'google' | 'naver' | 'apple' | 'kakao';
  access_token: string;
}

export interface SocialLoginResponse {
  token: string;
  user: {
    id: string;
    email: string;
    name: string;
    profile_image?: string;
  };
}

// ==================== 공지사항 관련 ====================
export interface NoticeListItem {
  n_idx: number;
  n_title: string;
  created_at: string;
  updated_at?: string;
}

export interface NoticeDetail {
  n_idx: number;
  n_title: string;
  n_detail: string;
  created_at: string;
  updated_at?: string;
  nd_detail?: string;
  nd_file_url?: string;
}

export interface NoticeCreateRequest {
  n_idx?: number;
  n_title: string;
  n_detail: string;
  nd_detail?: string;
  nd_file_url?: string;
}

// ==================== 프로모션 관련 ====================
export interface PromotionItem {
  p_idx: number;
  p_title: string;
  p_image_url: string;
  p_action_type: string;
  p_action_target: string;
  p_display_order: number;
  p_is_active: boolean;
  p_start_datetime: string;
  p_end_datetime: string;
  created_at?: string;
  updated_at?: string;
}

export interface PromotionRequest {
  p_idx?: number;
  p_title: string;
  p_image_url: string;
  p_action_type: string;
  p_action_target?: string;
  p_display_order?: number;
  p_is_active?: boolean;
  p_start_datetime?: string;
  p_end_datetime?: string;
}

// ==================== 주문 관련 ====================
export interface OrderListItem {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  orderedAt: string;
  expectedDelivery?: string;
  totalAmount: number;
  items: OrderItem[];
}

export interface OrderItem {
  id: string;
  productName: string;
  quantity: number;
  price: number;
  productImage?: string;
}

export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'SHIPPING' | 'DELIVERED' | 'CANCELLED';

export interface OrderCreateRequest {
  items: {
    productId: string;
    quantity: number;
  }[];
  deliveryAddress?: string;
  paymentMethod?: string;
  note?: string;
}

export interface OrderSummary {
  totalOrders: number;
  pendingOrders: number;
  completedOrders: number;
  totalAmount: number;
}

// ==================== 사용자 관련 ====================
export interface UserProfile {
  id: string;
  email: string;
  name: string;
  phone?: string;
  profileImage?: string;
  createdAt: string;
  stores?: Store[];
}

export interface Store {
  store_id: string;
  store_name: string;
  business_number: string;
  address: string;
  phone: string;
  is_approved: boolean;
  franchise_id?: string;
  franchise_name?: string;
}

// ==================== 상품 관련 ====================
export interface Product {
  id: string;
  name: string;
  description?: string;
  price: number;
  imageUrl?: string;
  category: string;
  stock?: number;
  unit: string;
  isAvailable: boolean;
}

// ==================== 장바구니 관련 ====================
export interface CartItem {
  cart_item_id: string;
  product: Product;
  quantity: number;
  addedAt: string;
}

export interface CartUpdateRequest {
  quantity: number;
}

// ==================== 프랜차이즈 관련 ====================
export interface Franchise {
  franchise_id: string;
  franchise_name: string;
  description?: string;
  logo_url?: string;
  is_active: boolean;
  created_at: string;
}

// ==================== 타입 변환 유틸리티 ====================
// API 응답을 앱 내부 타입으로 변환하는 매퍼 함수들

export const mapNoticeToInternal = (notice: NoticeListItem) => ({
  id: notice.n_idx.toString(),
  title: notice.n_title,
  content: '', // 리스트에서는 content가 없음
  createdAt: new Date(notice.created_at),
  isImportant: false, // API에서 제공하지 않으므로 기본값
});

export const mapPromotionToInternal = (promotion: PromotionItem) => ({
  id: promotion.p_idx.toString(),
  title: promotion.p_title,
  imageUrl: promotion.p_image_url,
  linkUrl: promotion.p_action_target,
  description: '', // API에서 제공하지 않음
});

export const mapOrderToInternal = (order: any): OrderListItem => {
  // TODO: 실제 API 응답 구조에 맞게 수정 필요
  return {
    id: order.id,
    orderNumber: order.orderNumber,
    status: order.status,
    orderedAt: order.orderedAt,
    expectedDelivery: order.expectedDelivery,
    totalAmount: order.totalAmount,
    items: order.items,
  };
};
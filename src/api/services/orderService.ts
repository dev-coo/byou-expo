import apiClient from '../client';
import {
  OrderListItem,
  OrderCreateRequest,
  OrderSummary,
  OrderStatus
} from '../../types/api';

class OrderService {
  /**
   * 주문 목록 조회
   */
  async getOrders(): Promise<OrderListItem[]> {
    try {
      const response = await apiClient.axios.get<{ message: string }>('/orders');
      // TODO: API 응답 구조가 확정되면 수정 필요
      // 현재는 메시지만 반환하므로 빈 배열 반환
      console.log('Orders response:', response.data);
      return [];
    } catch (error) {
      console.error('Failed to fetch orders:', error);
      throw error;
    }
  }

  /**
   * 주문 상세 조회
   */
  async getOrderById(id: string): Promise<OrderListItem> {
    try {
      const response = await apiClient.axios.get<OrderListItem>(`/orders/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Failed to fetch order ${id}:`, error);
      throw error;
    }
  }

  /**
   * 새 주문 생성
   */
  async createOrder(data: OrderCreateRequest): Promise<{ message: string; orderId?: string }> {
    try {
      const response = await apiClient.axios.post<{ message: string; orderId?: string }>('/orders', data);
      return response.data;
    } catch (error) {
      console.error('Failed to create order:', error);
      throw error;
    }
  }

  /**
   * 주문 요약 정보 조회
   */
  async getOrderSummary(): Promise<OrderSummary> {
    try {
      const response = await apiClient.axios.get<OrderSummary>('/orders/summary');
      return response.data;
    } catch (error) {
      console.error('Failed to fetch order summary:', error);
      throw error;
    }
  }

  /**
   * 주문 상태 업데이트 (사용자용)
   */
  async updateOrderStatus(id: string, status: OrderStatus): Promise<{ message: string }> {
    try {
      const response = await apiClient.axios.patch<{ message: string }>(
        `/orders/${id}/status`,
        { status }
      );
      return response.data;
    } catch (error) {
      console.error(`Failed to update order ${id} status:`, error);
      throw error;
    }
  }

  /**
   * 주문 취소
   */
  async cancelOrder(id: string, reason?: string): Promise<{ message: string }> {
    try {
      const response = await apiClient.axios.patch<{ message: string }>(
        `/orders/${id}/status`,
        {
          status: 'CANCELLED',
          reason
        }
      );
      return response.data;
    } catch (error) {
      console.error(`Failed to cancel order ${id}:`, error);
      throw error;
    }
  }

  /**
   * 진행 중인 주문 조회
   */
  async getActiveOrders(): Promise<OrderListItem[]> {
    try {
      const orders = await this.getOrders();
      return orders.filter(order =>
        order.status === 'PENDING' ||
        order.status === 'CONFIRMED' ||
        order.status === 'SHIPPING'
      );
    } catch (error) {
      console.error('Failed to fetch active orders:', error);
      throw error;
    }
  }

  /**
   * 최근 주문 조회
   */
  async getRecentOrders(limit: number = 5): Promise<OrderListItem[]> {
    try {
      const orders = await this.getOrders();
      return orders
        .sort((a, b) => new Date(b.orderedAt).getTime() - new Date(a.orderedAt).getTime())
        .slice(0, limit);
    } catch (error) {
      console.error('Failed to fetch recent orders:', error);
      throw error;
    }
  }

  /**
   * 가장 오래된 주문 조회 (빠른 재주문용)
   */
  async getEarliestOrder(): Promise<OrderListItem | null> {
    try {
      const orders = await this.getOrders();
      if (orders.length === 0) return null;

      return orders.sort((a, b) =>
        new Date(a.orderedAt).getTime() - new Date(b.orderedAt).getTime()
      )[0];
    } catch (error) {
      console.error('Failed to fetch earliest order:', error);
      throw error;
    }
  }
}

export default new OrderService();
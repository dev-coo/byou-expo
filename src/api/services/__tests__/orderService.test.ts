import MockAdapter from 'axios-mock-adapter';
import apiClient from '../../client';
import orderService from '../orderService';
import { OrderListItem, OrderStatus } from '../../../types/api';

describe('OrderService', () => {
  let mock: MockAdapter;

  beforeEach(() => {
    mock = new MockAdapter(apiClient.axios);
  });

  afterEach(() => {
    mock.restore();
  });

  describe('getOrders', () => {
    it('should fetch orders successfully', async () => {
      mock.onGet('/orders').reply(200, {
        message: '주문 목록 조회',
      });

      const result = await orderService.getOrders();

      // 현재 API가 메시지만 반환하므로 빈 배열 반환 확인
      expect(result).toEqual([]);
    });

    it('should handle API errors', async () => {
      mock.onGet('/orders').reply(500);

      await expect(orderService.getOrders()).rejects.toThrow();
    });
  });

  describe('getOrderById', () => {
    it('should fetch order details by id', async () => {
      const mockOrder: OrderListItem = {
        id: '1',
        orderNumber: 'ORD-2024-001',
        status: 'PENDING',
        orderedAt: '2024-01-01T10:00:00',
        totalAmount: 100000,
        items: [
          {
            id: '1',
            productName: '대두유 18L',
            quantity: 2,
            price: 50000,
          },
        ],
      };

      mock.onGet('/orders/1').reply(200, mockOrder);

      const result = await orderService.getOrderById('1');

      expect(result).toEqual(mockOrder);
      expect(result.orderNumber).toBe('ORD-2024-001');
    });
  });

  describe('createOrder', () => {
    it('should create new order successfully', async () => {
      const newOrder = {
        items: [
          { productId: '1', quantity: 2 },
          { productId: '2', quantity: 1 },
        ],
      };

      mock.onPost('/orders').reply(200, {
        message: '주문 생성',
        orderId: 'new-order-id',
      });

      const result = await orderService.createOrder(newOrder);

      expect(result.message).toBe('주문 생성');
      expect(result.orderId).toBe('new-order-id');
    });
  });

  describe('updateOrderStatus', () => {
    it('should update order status successfully', async () => {
      const status: OrderStatus = 'CONFIRMED';

      mock.onPatch('/orders/1/status').reply(200, {
        message: '주문 상태 업데이트 성공',
      });

      const result = await orderService.updateOrderStatus('1', status);

      expect(result.message).toBe('주문 상태 업데이트 성공');
    });
  });

  describe('cancelOrder', () => {
    it('should cancel order with reason', async () => {
      mock.onPatch('/orders/1/status').reply(200, {
        message: '주문 취소 성공',
      });

      const result = await orderService.cancelOrder('1', '고객 요청');

      expect(result.message).toBe('주문 취소 성공');
    });
  });

  describe('getActiveOrders', () => {
    it('should filter only active orders', async () => {
      // Mock 데이터가 없으므로 빈 배열 반환 테스트
      mock.onGet('/orders').reply(200, {
        message: '주문 목록 조회',
      });

      const result = await orderService.getActiveOrders();

      expect(result).toEqual([]);
    });
  });

  describe('getRecentOrders', () => {
    it('should return recent orders with limit', async () => {
      mock.onGet('/orders').reply(200, {
        message: '주문 목록 조회',
      });

      const result = await orderService.getRecentOrders(3);

      expect(result).toEqual([]);
    });
  });

  describe('getEarliestOrder', () => {
    it('should return null when no orders exist', async () => {
      mock.onGet('/orders').reply(200, {
        message: '주문 목록 조회',
      });

      const result = await orderService.getEarliestOrder();

      expect(result).toBeNull();
    });
  });

  describe('getOrderSummary', () => {
    it('should fetch order summary successfully', async () => {
      const mockSummary = {
        totalOrders: 10,
        pendingOrders: 2,
        completedOrders: 8,
        totalAmount: 1000000,
      };

      mock.onGet('/orders/summary').reply(200, mockSummary);

      const result = await orderService.getOrderSummary();

      expect(result).toEqual(mockSummary);
      expect(result.totalOrders).toBe(10);
    });
  });
});
import { create } from 'zustand';
import { IOrder } from '../types';
import { mockOrders, mockCurrentOrder } from '../mocks/orders';

interface OrderState {
  orders: IOrder[];
  currentOrder: IOrder | null;
  setOrders: (orders: IOrder[]) => void;
  setCurrentOrder: (order: IOrder | null) => void;
  getRecentOrder: () => IOrder | null;
  updateItemQuantity: (orderId: string, itemId: string, quantity: number) => void;
  initializeMockData: () => void;
}

export const useOrderStore = create<OrderState>((set, get) => ({
  orders: [],
  currentOrder: null,

  setOrders: (orders) => set({ orders }),

  setCurrentOrder: (order) => set({ currentOrder: order }),

  getRecentOrder: () => {
    const { orders } = get();
    if (!orders || orders.length === 0) return null;
    // 가장 먼저 한 주문 반환 (날짜 오름차순 정렬 후 첫 번째)
    return orders.sort((a, b) =>
      new Date(a.orderedAt).getTime() - new Date(b.orderedAt).getTime()
    )[0];
  },

  updateItemQuantity: (orderId, itemId, quantity) => {
    set((state) => ({
      orders: state.orders.map(order => {
        if (order.id === orderId) {
          return {
            ...order,
            items: order.items.map(item =>
              item.id === itemId ? { ...item, quantity } : item
            )
          };
        }
        return order;
      })
    }));
  },

  initializeMockData: () => {
    set({
      orders: mockOrders,
      currentOrder: mockCurrentOrder
    });
  }
}));
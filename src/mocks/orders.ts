import { IOrder } from '../types';

export const mockOrders: IOrder[] = [
  {
    id: '1',
    orderNumber: '2024-001',
    status: 'DELIVERED',
    orderedAt: new Date('2024-01-10T09:00:00'),
    expectedDelivery: new Date('2024-01-11T14:00:00'),
    items: [
      {
        id: '1',
        productName: '프리미엄 대두유',
        quantity: 2,
        price: 45000,
        unit: '18L'
      },
      {
        id: '2',
        productName: '카놀라유',
        quantity: 1,
        price: 38000,
        unit: '18L'
      }
    ],
    totalAmount: 128000
  },
  {
    id: '2',
    orderNumber: '2024-002',
    status: 'SHIPPING',
    orderedAt: new Date('2024-01-15T10:30:00'),
    expectedDelivery: new Date('2024-01-16T15:00:00'),
    items: [
      {
        id: '3',
        productName: '팜올레인',
        quantity: 3,
        price: 35000,
        unit: '18L'
      }
    ],
    totalAmount: 105000
  }
];

export const mockCurrentOrder: IOrder | null = {
  id: '3',
  orderNumber: '2024-003',
  status: 'SHIPPING',
  orderedAt: new Date('2024-01-16T08:00:00'),
  expectedDelivery: new Date('2024-01-17T14:00:00'),
  items: [
    {
      id: '4',
      productName: '프리미엄 대두유',
      quantity: 1,
      price: 45000,
      unit: '18L'
    },
    {
      id: '5',
      productName: '쇼트닝',
      quantity: 2,
      price: 42000,
      unit: '16kg'
    }
  ],
  totalAmount: 129000
};
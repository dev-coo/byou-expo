export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'SHIPPING' | 'DELIVERED';

export interface IOrderItem {
  id: string;
  productName: string;
  quantity: number;
  price: number;
  unit: string;
}

export interface IOrder {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  orderedAt: Date;
  expectedDelivery?: Date;
  items: IOrderItem[];
  totalAmount: number;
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
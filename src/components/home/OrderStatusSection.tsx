import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useAuth } from '../../contexts/AuthContext';
import { useOrderStore } from '../../stores/orderStore';
import { Colors } from '../../constants/Colors';
import { IOrder, IOrderItem } from '../../types';

const OrderStatusSection = () => {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const { orders, currentOrder, getRecentOrder } = useOrderStore();

  if (!isAuthenticated) {
    return <GuestView />;
  }

  if (!orders || orders.length === 0) {
    return <FirstOrderPrompt />;
  }

  if (currentOrder) {
    return <OrderTracker order={currentOrder} />;
  }

  const recentOrder = getRecentOrder();
  if (recentOrder) {
    return <QuickReorder order={recentOrder} />;
  }

  return <FirstOrderPrompt />;
};

const GuestView = () => {
  const router = useRouter();

  return (
    <View style={styles.card}>
      <View style={styles.guestContainer}>
        <Ionicons name="cart-outline" size={48} color={Colors.primary} />
        <Text style={styles.guestTitle}>로그인하고 주문을 시작하세요</Text>
        <Text style={styles.guestSubtitle}>B2B 특별 가격으로 구매 가능</Text>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => router.push('/(tabs)/orders')}
        >
          <Text style={styles.primaryButtonText}>상품 보기</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const FirstOrderPrompt = () => {
  const router = useRouter();

  return (
    <View style={styles.card}>
      <View style={styles.firstOrderContainer}>
        <Ionicons name="gift-outline" size={48} color={Colors.primary} />
        <Text style={styles.firstOrderTitle}>첫 주문을 해보세요!</Text>
        <Text style={styles.firstOrderSubtitle}>
          신규 고객 특별 할인 혜택
        </Text>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => router.push('/(tabs)/orders')}
        >
          <Text style={styles.primaryButtonText}>전체 상품 보기</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const OrderTracker = ({ order }: { order: IOrder }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING': return Colors.warning;
      case 'CONFIRMED': return Colors.info;
      case 'SHIPPING': return Colors.primary;
      case 'DELIVERED': return Colors.success;
      default: return Colors.text.secondary;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'PENDING': return '접수중';
      case 'CONFIRMED': return '접수완료';
      case 'SHIPPING': return '배송중';
      case 'DELIVERED': return '배송완료';
      default: return status;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'PENDING': return 'time-outline';
      case 'CONFIRMED': return 'checkmark-circle-outline';
      case 'SHIPPING': return 'car-outline';
      case 'DELIVERED': return 'checkbox-outline';
      default: return 'ellipse-outline';
    }
  };

  const getProgressPercentage = (status: string) => {
    switch (status) {
      case 'PENDING': return 25;
      case 'CONFIRMED': return 50;
      case 'SHIPPING': return 75;
      case 'DELIVERED': return 100;
      default: return 0;
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.orderHeader}>
        <Text style={styles.orderTitle}>📦 현재 주문 상태</Text>
        <Text style={styles.orderNumber}>주문번호: #{order.orderNumber}</Text>
      </View>

      <View style={styles.statusContainer}>
        <View style={styles.statusIconContainer}>
          <Ionicons
            name={getStatusIcon(order.status) as any}
            size={32}
            color={getStatusColor(order.status)}
          />
        </View>
        <Text style={[styles.statusText, { color: getStatusColor(order.status) }]}>
          {getStatusText(order.status)}
        </Text>
      </View>

      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${getProgressPercentage(order.status)}%`,
                backgroundColor: getStatusColor(order.status)
              }
            ]}
          />
        </View>
        <View style={styles.progressLabels}>
          <Text style={styles.progressLabel}>접수</Text>
          <Text style={styles.progressLabel}>확인</Text>
          <Text style={styles.progressLabel}>배송</Text>
          <Text style={styles.progressLabel}>완료</Text>
        </View>
      </View>

      {order.expectedDelivery && (
        <View style={styles.deliveryInfo}>
          <Ionicons name="time-outline" size={16} color={Colors.text.secondary} />
          <Text style={styles.deliveryText}>
            예상 도착: {new Date(order.expectedDelivery).toLocaleDateString('ko-KR')} {new Date(order.expectedDelivery).toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })}
          </Text>
        </View>
      )}
    </View>
  );
};

const QuickReorder = ({ order }: { order: IOrder }) => {
  const router = useRouter();
  const [quantities, setQuantities] = useState<{ [key: string]: number }>(
    order.items.reduce((acc, item) => ({ ...acc, [item.id]: item.quantity }), {})
  );

  const updateQuantity = (itemId: string, delta: number) => {
    setQuantities(prev => ({
      ...prev,
      [itemId]: Math.max(0, (prev[itemId] || 0) + delta)
    }));
  };

  const handleDirectOrder = () => {
    Alert.alert('주문 확인', '선택한 상품으로 바로 주문하시겠습니까?', [
      { text: '취소', style: 'cancel' },
      { text: '주문하기', onPress: () => Alert.alert('주문 완료', '주문이 접수되었습니다.') }
    ]);
  };

  const handleAddToCart = () => {
    Alert.alert('장바구니', '장바구니에 추가되었습니다.', [
      { text: '계속 쇼핑', style: 'cancel' },
      { text: '장바구니 보기', onPress: () => router.push('/(tabs)/orders') }
    ]);
  };

  return (
    <View style={styles.card}>
      <View style={styles.reorderHeader}>
        <Text style={styles.reorderTitle}>🔄 빠른 주문</Text>
        <Text style={styles.reorderDate}>
          최근 주문: {new Date(order.orderedAt).toLocaleDateString('ko-KR')}
        </Text>
      </View>

      <View style={styles.itemsList}>
        {order.items.map((item) => (
          <View key={item.id} style={styles.reorderItem}>
            <View style={styles.itemInfo}>
              <Text style={styles.itemName}>{item.productName}</Text>
              <Text style={styles.itemUnit}>{item.unit}</Text>
            </View>
            <View style={styles.quantityControl}>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => updateQuantity(item.id, -1)}
              >
                <Ionicons name="remove" size={20} color={Colors.primary} />
              </TouchableOpacity>
              <Text style={styles.quantityText}>{quantities[item.id]}</Text>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => updateQuantity(item.id, 1)}
              >
                <Ionicons name="add" size={20} color={Colors.primary} />
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[styles.actionButton, styles.orderButton]}
          onPress={handleDirectOrder}
        >
          <Text style={styles.orderButtonText}>바로 주문</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.actionButton, styles.cartButton]}
          onPress={handleAddToCart}
        >
          <Text style={styles.cartButtonText}>장바구니 담기</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.background,
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 20,
    marginVertical: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },

  // Guest View
  guestContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  guestTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginTop: 12,
    marginBottom: 8,
  },
  guestSubtitle: {
    fontSize: 14,
    color: Colors.text.secondary,
    marginBottom: 20,
  },

  // First Order
  firstOrderContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  firstOrderTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginTop: 12,
    marginBottom: 8,
  },
  firstOrderSubtitle: {
    fontSize: 14,
    color: Colors.text.secondary,
    marginBottom: 20,
  },

  // Order Tracker
  orderHeader: {
    marginBottom: 16,
  },
  orderTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: 4,
  },
  orderNumber: {
    fontSize: 14,
    color: Colors.text.secondary,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  statusIconContainer: {
    marginRight: 12,
  },
  statusText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  progressContainer: {
    marginBottom: 16,
  },
  progressBar: {
    height: 8,
    backgroundColor: Colors.surface,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressLabel: {
    fontSize: 12,
    color: Colors.text.secondary,
  },
  deliveryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  deliveryText: {
    fontSize: 14,
    color: Colors.text.secondary,
    marginLeft: 8,
  },

  // Quick Reorder
  reorderHeader: {
    marginBottom: 16,
  },
  reorderTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: 4,
  },
  reorderDate: {
    fontSize: 14,
    color: Colors.text.secondary,
  },
  itemsList: {
    marginBottom: 16,
  },
  reorderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text.primary,
  },
  itemUnit: {
    fontSize: 14,
    color: Colors.text.secondary,
    marginTop: 2,
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quantityButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginHorizontal: 16,
    minWidth: 20,
    textAlign: 'center',
  },

  // Buttons
  primaryButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  primaryButtonText: {
    color: Colors.text.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  orderButton: {
    backgroundColor: Colors.primary,
  },
  orderButtonText: {
    color: Colors.text.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  cartButton: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  cartButtonText: {
    color: Colors.primary,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default OrderStatusSection;
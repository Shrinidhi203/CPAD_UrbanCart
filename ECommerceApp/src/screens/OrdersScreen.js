import React, { useContext } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
  StatusBar,
} from 'react-native';
import { OrderContext } from '../context/OrderContext';

export default function OrdersScreen({ navigation }) {
  const { orders } = useContext(OrderContext);

  const formatPrice = (price) => {
    return '₹' + price.toLocaleString('en-IN');
  };

  const getDiscountedPrice = (price, discount) => {
    return Math.round(price - (price * discount) / 100);
  };

  const renderOrderItem = (item) => (
    <View key={item.id} style={styles.orderProduct}>
      <Image source={{ uri: item.image_url }} style={styles.productImage} resizeMode="contain" />
      <View style={styles.productInfo}>
        <Text style={styles.productName} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.productMeta}>
          Qty: {item.quantity} × {formatPrice(getDiscountedPrice(item.price, item.discount_percentage))}
        </Text>
      </View>
    </View>
  );

  const renderOrder = ({ item: order }) => (
    <View style={styles.orderCard}>
      <View style={styles.orderHeader}>
        <View>
          <Text style={styles.orderId}>Order #{order.id.toString().slice(-6)}</Text>
          <Text style={styles.orderDate}>{order.date}</Text>
        </View>
        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>{order.status}</Text>
        </View>
      </View>

      <View style={styles.orderItems}>
        {order.items.map(renderOrderItem)}
      </View>

      <View style={styles.orderFooter}>
        <Text style={styles.orderSummary}>
          {order.itemCount} {order.itemCount === 1 ? 'item' : 'items'}
        </Text>
        <Text style={styles.orderTotal}>Order Total: {formatPrice(order.total)}</Text>
      </View>
    </View>
  );

  if (orders.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <StatusBar barStyle="light-content" backgroundColor="#131921" />
        <Text style={styles.emptyIcon}>{'📦'}</Text>
        <Text style={styles.emptyTitle}>No orders yet</Text>
        <Text style={styles.emptySubtitle}>Your order history will appear here once you place an order.</Text>
        <TouchableOpacity
          style={styles.shopButton}
          onPress={() => navigation.navigate('Dashboard')}
        >
          <Text style={styles.shopButtonText}>Continue Shopping</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#131921" />
      <FlatList
        data={orders}
        renderItem={renderOrder}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EAEDED',
  },
  listContent: {
    padding: 10,
    paddingBottom: 20,
  },
  orderCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E6E6E6',
    overflow: 'hidden',
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
    backgroundColor: '#F7F7F7',
    borderBottomWidth: 1,
    borderBottomColor: '#E6E6E6',
  },
  orderId: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0F1111',
  },
  orderDate: {
    fontSize: 12,
    color: '#565959',
    marginTop: 2,
  },
  statusBadge: {
    backgroundColor: '#067D62',
    borderRadius: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  orderItems: {
    padding: 14,
  },
  orderProduct: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  productImage: {
    width: 50,
    height: 50,
    borderRadius: 4,
    backgroundColor: '#F8F8F8',
  },
  productInfo: {
    flex: 1,
    marginLeft: 12,
  },
  productName: {
    fontSize: 13,
    color: '#0F1111',
    fontWeight: '500',
  },
  productMeta: {
    fontSize: 12,
    color: '#565959',
    marginTop: 2,
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
    borderTopWidth: 1,
    borderTopColor: '#E6E6E6',
    backgroundColor: '#FAFAFA',
  },
  orderSummary: {
    fontSize: 13,
    color: '#565959',
  },
  orderTotal: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#0F1111',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 30,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0F1111',
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#565959',
    marginTop: 8,
    textAlign: 'center',
    lineHeight: 20,
  },
  shopButton: {
    backgroundColor: '#FFD814',
    borderRadius: 20,
    paddingHorizontal: 32,
    paddingVertical: 12,
    marginTop: 24,
    borderWidth: 1,
    borderColor: '#FCD200',
  },
  shopButtonText: {
    color: '#0F1111',
    fontSize: 15,
    fontWeight: '600',
  },
});

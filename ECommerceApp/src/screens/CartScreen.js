import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
  StatusBar,
  Modal,
} from 'react-native';
import { CartContext } from '../context/CartContext';
import { OrderContext } from '../context/OrderContext';

export default function CartScreen({ navigation }) {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    getCartTotal,
    clearCart,
  } = useContext(CartContext);
  const { addOrder } = useContext(OrderContext);

  const [showConfirm, setShowConfirm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [orderTotal, setOrderTotal] = useState('');
  const [orderCount, setOrderCount] = useState(0);

  const formatPrice = (price) => {
    return '₹' + price.toLocaleString('en-IN');
  };

  const getDiscountedPrice = (price, discount) => {
    return Math.round(price - (price * discount) / 100);
  };

  const getTotalItems = () => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  };

  const handleCheckout = () => {
    setOrderTotal(formatPrice(getCartTotal()));
    setOrderCount(getTotalItems());
    setShowConfirm(true);
  };

  const handlePlaceOrder = () => {
    setShowConfirm(false);
    addOrder(cartItems, getCartTotal(), getTotalItems());
    clearCart();
    setShowSuccess(true);
  };

  const handleSuccessDone = () => {
    setShowSuccess(false);
    navigation.navigate('Orders');
  };

  const renderCartItem = ({ item }) => {
    const itemPrice = getDiscountedPrice(item.price, item.discount_percentage);
    return (
      <View style={styles.cartItem}>
        <View style={styles.itemRow}>
          <View style={styles.itemImageWrapper}>
            <Image source={{ uri: item.image_url }} style={styles.itemImage} resizeMode="contain" />
          </View>
          <View style={styles.itemDetails}>
            <Text style={styles.itemName} numberOfLines={2}>{item.name}</Text>
            <Text style={styles.itemPrice}>{formatPrice(itemPrice)}</Text>
            {item.discount_percentage > 0 && (
              <View style={styles.itemMrpRow}>
                <Text style={styles.itemMrpLabel}>M.R.P.: </Text>
                <Text style={styles.itemMrp}>{formatPrice(item.price)}</Text>
              </View>
            )}
            <Text style={styles.itemStock}>In Stock</Text>
            <Text style={styles.freeDelivery}>FREE Delivery</Text>
          </View>
        </View>
        <View style={styles.actionsRow}>
          <View style={styles.quantityControl}>
            <TouchableOpacity
              style={[styles.qtyBtn, item.quantity <= 1 && styles.qtyBtnDelete]}
              onPress={() => {
                if (item.quantity <= 1) {
                  removeFromCart(item.id);
                } else {
                  updateQuantity(item.id, item.quantity - 1);
                }
              }}
            >
              <Text style={styles.qtyBtnText}>{item.quantity <= 1 ? '🗑' : '−'}</Text>
            </TouchableOpacity>
            <View style={styles.qtyDisplay}>
              <Text style={styles.qtyText}>{item.quantity}</Text>
            </View>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => updateQuantity(item.id, item.quantity + 1)}
            >
              <Text style={styles.qtyBtnText}>+</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.actionDivider} />
          <TouchableOpacity onPress={() => removeFromCart(item.id)}>
            <Text style={styles.deleteText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  if (cartItems.length === 0 && !showSuccess) {
    return (
      <View style={styles.emptyContainer}>
        <StatusBar barStyle="light-content" backgroundColor="#131921" />
        <Text style={styles.emptyCart}>{'🛒'}</Text>
        <Text style={styles.emptyTitle}>Your UrbanCart is empty</Text>
        <Text style={styles.emptySubtitle}>Your shopping cart is waiting. Give it purpose - fill it with products.</Text>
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

      <View style={styles.subtotalBar}>
        <Text style={styles.subtotalText}>
          Subtotal ({getTotalItems()} {getTotalItems() === 1 ? 'item' : 'items'}):{' '}
          <Text style={styles.subtotalAmount}>{formatPrice(getCartTotal())}</Text>
        </Text>
        <TouchableOpacity style={styles.checkoutButton} onPress={handleCheckout}>
          <Text style={styles.checkoutText}>Proceed to Buy ({getTotalItems()} {getTotalItems() === 1 ? 'item' : 'items'})</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={cartItems}
        renderItem={renderCartItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />

      <Modal visible={showConfirm} transparent animationType="fade" onRequestClose={() => setShowConfirm(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Confirm Order</Text>
            <Text style={styles.modalMessage}>
              Place order for {orderCount} {orderCount === 1 ? 'item' : 'items'} totalling {orderTotal}?
            </Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.modalCancelBtn} onPress={() => setShowConfirm(false)}>
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalConfirmBtn} onPress={handlePlaceOrder}>
                <Text style={styles.modalConfirmText}>Place Order</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal visible={showSuccess} transparent animationType="fade" onRequestClose={handleSuccessDone}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.successIcon}>{'✅'}</Text>
            <Text style={styles.modalTitle}>Order Placed Successfully!</Text>
            <Text style={styles.modalMessage}>
              Your order of {orderTotal} has been confirmed.{'\n'}Estimated delivery in 3-5 business days.
            </Text>
            <TouchableOpacity style={styles.successBtn} onPress={handleSuccessDone}>
              <Text style={styles.successBtnText}>View My Orders</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EAEDED',
  },
  subtotalBar: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#DDD',
  },
  subtotalText: {
    fontSize: 16,
    color: '#0F1111',
    marginBottom: 12,
  },
  subtotalAmount: {
    fontWeight: 'bold',
    fontSize: 18,
  },
  checkoutButton: {
    backgroundColor: '#FFD814',
    borderRadius: 8,
    paddingVertical: 13,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FCD200',
  },
  checkoutText: {
    color: '#0F1111',
    fontSize: 15,
    fontWeight: '600',
  },
  listContent: {
    paddingBottom: 20,
  },
  cartItem: {
    backgroundColor: '#FFFFFF',
    padding: 14,
  },
  itemRow: {
    flexDirection: 'row',
  },
  itemImageWrapper: {
    width: 100,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemImage: {
    width: 90,
    height: 90,
  },
  itemDetails: {
    flex: 1,
    marginLeft: 14,
  },
  itemName: {
    fontSize: 14,
    color: '#0F1111',
    lineHeight: 20,
  },
  itemPrice: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0F1111',
    marginTop: 4,
  },
  itemMrpRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  itemMrpLabel: {
    fontSize: 12,
    color: '#565959',
  },
  itemMrp: {
    fontSize: 12,
    color: '#565959',
    textDecorationLine: 'line-through',
  },
  itemStock: {
    fontSize: 12,
    color: '#007600',
    marginTop: 4,
    fontWeight: '500',
  },
  freeDelivery: {
    fontSize: 12,
    color: '#565959',
    marginTop: 2,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D5D9D9',
    borderRadius: 8,
    overflow: 'hidden',
  },
  qtyBtn: {
    width: 38,
    height: 34,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F0F2F2',
  },
  qtyBtnDelete: {
    backgroundColor: '#F0F2F2',
  },
  qtyBtnText: {
    fontSize: 16,
    color: '#0F1111',
    fontWeight: '600',
  },
  qtyDisplay: {
    paddingHorizontal: 16,
    height: 34,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: '#D5D9D9',
  },
  qtyText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0F1111',
  },
  actionDivider: {
    width: 1,
    height: 20,
    backgroundColor: '#D5D9D9',
    marginHorizontal: 14,
  },
  deleteText: {
    fontSize: 13,
    color: '#007185',
    fontWeight: '500',
  },
  separator: {
    height: 8,
    backgroundColor: '#EAEDED',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 30,
  },
  emptyCart: {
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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 24,
    marginHorizontal: 40,
    width: '85%',
    maxWidth: 400,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0F1111',
    marginBottom: 10,
    textAlign: 'center',
  },
  modalMessage: {
    fontSize: 14,
    color: '#565959',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 20,
  },
  successIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  modalCancelBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D5D9D9',
    alignItems: 'center',
    backgroundColor: '#F0F2F2',
  },
  modalCancelText: {
    fontSize: 14,
    color: '#0F1111',
    fontWeight: '600',
  },
  modalConfirmBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#FFD814',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FCD200',
  },
  modalConfirmText: {
    fontSize: 14,
    color: '#0F1111',
    fontWeight: 'bold',
  },
  successBtn: {
    width: '100%',
    paddingVertical: 14,
    borderRadius: 8,
    backgroundColor: '#FFD814',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FCD200',
  },
  successBtnText: {
    fontSize: 15,
    color: '#0F1111',
    fontWeight: 'bold',
  },
});

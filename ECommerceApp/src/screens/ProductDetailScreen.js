import React, { useContext } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
  StatusBar,
} from 'react-native';
import { CartContext } from '../context/CartContext';

export default function ProductDetailScreen({ route, navigation }) {
  const { product } = route.params;
  const { addToCart } = useContext(CartContext);

  const getDiscountedPrice = (price, discount) => {
    return Math.round(price - (price * discount) / 100);
  };

  const formatPrice = (price) => {
    return '₹' + price.toLocaleString('en-IN');
  };

  const handleAddToCart = () => {
    addToCart(product);
    Alert.alert('Added to Cart', `${product.name} has been added to your cart.`, [
      { text: 'Continue Shopping', onPress: () => navigation.goBack() },
      { text: 'Go to Cart', onPress: () => navigation.navigate('Cart') },
    ]);
  };

  const discountedPrice = getDiscountedPrice(product.price, product.discount_percentage);
  const savings = product.price - discountedPrice;

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Text key={i} style={{ fontSize: 18, color: i <= Math.round(rating) ? '#FFA41C' : '#DDD' }}>
          {'★'}
        </Text>
      );
    }
    return stars;
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#131921" />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.imageSection}>
          <Image source={{ uri: product.image_url }} style={styles.image} resizeMode="contain" />
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.brand}>{product.category}</Text>
          <Text style={styles.productName}>{product.name}</Text>

          <TouchableOpacity style={styles.ratingRow}>
            <View style={styles.starsRow}>{renderStars(product.rating)}</View>
            <Text style={styles.ratingValue}>{product.rating}</Text>
            <Text style={styles.reviewLink}>
              {product.reviews_count.toLocaleString()} ratings
            </Text>
          </TouchableOpacity>

          <View style={styles.divider} />

          {product.discount_percentage > 0 && (
            <View style={styles.dealRow}>
              <View style={styles.dealTag}>
                <Text style={styles.dealTagText}>Deal</Text>
              </View>
              <Text style={styles.dealPercent}>-{product.discount_percentage}%</Text>
              <Text style={styles.dealPrice}>{formatPrice(discountedPrice)}</Text>
            </View>
          )}

          {product.discount_percentage === 0 && (
            <Text style={styles.regularPrice}>{formatPrice(discountedPrice)}</Text>
          )}

          {product.discount_percentage > 0 && (
            <View style={styles.mrpRow}>
              <Text style={styles.mrpLabel}>M.R.P.: </Text>
              <Text style={styles.mrpValue}>{formatPrice(product.price)}</Text>
            </View>
          )}

          {savings > 0 && (
            <Text style={styles.savingsText}>
              You save {formatPrice(savings)} ({product.discount_percentage}%)
            </Text>
          )}

          <Text style={styles.taxNote}>Inclusive of all taxes</Text>

          <View style={styles.divider} />

          <View style={styles.deliverySection}>
            <View style={styles.deliveryRow}>
              <Text style={styles.deliveryIcon}>{'🚚'}</Text>
              <View>
                <Text style={styles.deliveryLabel}>FREE Delivery</Text>
                <Text style={styles.deliverySub}>Standard delivery in 3-5 days</Text>
              </View>
            </View>
            <View style={styles.deliveryRow}>
              <Text style={styles.deliveryIcon}>{'↩️'}</Text>
              <View>
                <Text style={styles.deliveryLabel}>7-Day Returns</Text>
                <Text style={styles.deliverySub}>Easy returns & exchange</Text>
              </View>
            </View>
            <View style={styles.deliveryRow}>
              <Text style={styles.deliveryIcon}>{'🔒'}</Text>
              <View>
                <Text style={styles.deliveryLabel}>Secure Payment</Text>
                <Text style={styles.deliverySub}>100% secure transaction</Text>
              </View>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.stockRow}>
            {product.stock_quantity > 10 ? (
              <Text style={styles.inStock}>In Stock</Text>
            ) : (
              <Text style={styles.limitedStock}>Only {product.stock_quantity} left in stock - order soon.</Text>
            )}
          </View>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>About this item</Text>
          <Text style={styles.description}>{product.description}</Text>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.addToCartButton} onPress={handleAddToCart}>
          <Text style={styles.addToCartText}>Add to Cart</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.buyNowButton}
          onPress={() => {
            addToCart(product);
            navigation.navigate('Cart');
          }}
        >
          <Text style={styles.buyNowText}>Buy Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  imageSection: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E6E6E6',
  },
  image: {
    width: '100%',
    height: 300,
  },
  infoSection: {
    padding: 16,
  },
  brand: {
    fontSize: 13,
    color: '#007185',
    marginBottom: 4,
    fontWeight: '500',
  },
  productName: {
    fontSize: 18,
    color: '#0F1111',
    lineHeight: 24,
    marginBottom: 6,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  starsRow: {
    flexDirection: 'row',
  },
  ratingValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0F1111',
    marginLeft: 8,
  },
  reviewLink: {
    fontSize: 13,
    color: '#007185',
    marginLeft: 8,
  },
  divider: {
    height: 1,
    backgroundColor: '#E6E6E6',
    marginVertical: 12,
  },
  dealRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dealTag: {
    backgroundColor: '#CC0C39',
    borderRadius: 3,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginRight: 10,
  },
  dealTagText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  dealPercent: {
    fontSize: 22,
    color: '#CC0C39',
    fontWeight: '500',
    marginRight: 8,
  },
  dealPrice: {
    fontSize: 26,
    fontWeight: '500',
    color: '#0F1111',
  },
  regularPrice: {
    fontSize: 26,
    fontWeight: '500',
    color: '#0F1111',
  },
  mrpRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  mrpLabel: {
    fontSize: 13,
    color: '#565959',
  },
  mrpValue: {
    fontSize: 13,
    color: '#565959',
    textDecorationLine: 'line-through',
  },
  savingsText: {
    fontSize: 13,
    color: '#CC0C39',
    marginTop: 2,
    fontWeight: '500',
  },
  taxNote: {
    fontSize: 12,
    color: '#565959',
    marginTop: 4,
  },
  deliverySection: {
    gap: 12,
  },
  deliveryRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deliveryIcon: {
    fontSize: 20,
    marginRight: 12,
    width: 28,
    textAlign: 'center',
  },
  deliveryLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F1111',
  },
  deliverySub: {
    fontSize: 12,
    color: '#565959',
    marginTop: 1,
  },
  stockRow: {
    marginVertical: 2,
  },
  inStock: {
    fontSize: 16,
    color: '#007600',
    fontWeight: '600',
  },
  limitedStock: {
    fontSize: 14,
    color: '#CC0C39',
    fontWeight: '500',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F1111',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#333',
    lineHeight: 22,
  },
  bottomBar: {
    flexDirection: 'row',
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E6E6E6',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    gap: 10,
  },
  addToCartButton: {
    flex: 1,
    backgroundColor: '#FFD814',
    borderRadius: 20,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FCD200',
  },
  addToCartText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#0F1111',
  },
  buyNowButton: {
    flex: 1,
    backgroundColor: '#FFA41C',
    borderRadius: 20,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FF8F00',
  },
  buyNowText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#0F1111',
  },
});

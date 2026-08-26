import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  StatusBar,
  Modal,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import { PRODUCTS, CATEGORIES } from '../data/products';

export default function DashboardScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { user, logout } = useContext(AuthContext);
  const { getCartCount } = useContext(CartContext);

  const [addresses, setAddresses] = useState([
    { id: 1, label: 'Home', address: '123 MG Road, Bengaluru, Karnataka 560001' },
  ]);
  const [selectedAddress, setSelectedAddress] = useState(0);
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newLabel, setNewLabel] = useState('');
  const [newAddress, setNewAddress] = useState('');

  const handleAddAddress = () => {
    if (!newLabel.trim() || !newAddress.trim()) {
      Alert.alert('Error', 'Please fill in both fields');
      return;
    }
    const addr = {
      id: Date.now(),
      label: newLabel.trim(),
      address: newAddress.trim(),
    };
    setAddresses((prev) => [...prev, addr]);
    setSelectedAddress(addresses.length);
    setNewLabel('');
    setNewAddress('');
    setShowAddForm(false);
  };

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getDiscountedPrice = (price, discount) => {
    return Math.round(price - (price * discount) / 100);
  };

  const formatPrice = (price) => {
    return '₹' + price.toLocaleString('en-IN');
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Text key={i} style={[styles.star, { color: i <= Math.round(rating) ? '#FFA41C' : '#DDD' }]}>
          {'★'}
        </Text>
      );
    }
    return stars;
  };

  const renderProductCard = ({ item }) => (
    <TouchableOpacity
      style={styles.productCard}
      onPress={() => navigation.navigate('ProductDetail', { product: item })}
      activeOpacity={0.7}
    >
      <View style={styles.imageContainer}>
        <Image source={{ uri: item.image_url }} style={styles.productImage} resizeMode="contain" />
        {item.discount_percentage > 0 && (
          <View style={styles.dealBadge}>
            <Text style={styles.dealText}>{item.discount_percentage}% off</Text>
          </View>
        )}
      </View>
      <View style={styles.productInfo}>
        <Text style={styles.productName} numberOfLines={2}>
          {item.name}
        </Text>
        <View style={styles.ratingRow}>
          <View style={styles.starsRow}>{renderStars(item.rating)}</View>
          <Text style={styles.reviewCount}>{item.reviews_count.toLocaleString()}</Text>
        </View>
        <View style={styles.priceRow}>
          <Text style={styles.productPrice}>
            {formatPrice(getDiscountedPrice(item.price, item.discount_percentage))}
          </Text>
        </View>
        {item.discount_percentage > 0 && (
          <View style={styles.mrpRow}>
            <Text style={styles.mrpLabel}>M.R.P.: </Text>
            <Text style={styles.originalPrice}>{formatPrice(item.price)}</Text>
          </View>
        )}
        <Text style={styles.deliveryText}>FREE Delivery by UrbanCart</Text>
      </View>
    </TouchableOpacity>
  );

  const currentAddr = addresses[selectedAddress];

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar barStyle="light-content" backgroundColor="#131921" />

      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.headerLogo}>UrbanCart</Text>
          <View style={styles.headerActions}>
            <TouchableOpacity
              style={styles.ordersButton}
              onPress={() => navigation.navigate('Orders')}
            >
              <Text style={styles.ordersIcon}>{'📦'}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.cartButton}
              onPress={() => navigation.navigate('Cart')}
            >
              <Text style={styles.cartIcon}>{'🛒'}</Text>
              {getCartCount() > 0 && (
                <View style={styles.cartBadge}>
                  <Text style={styles.cartBadgeText}>{getCartCount()}</Text>
                </View>
              )}
            </TouchableOpacity>
            <TouchableOpacity style={styles.logoutButton} onPress={logout}>
              <Text style={styles.logoutText}>Sign Out</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.searchBar}>
          <Text style={styles.searchIcon}>{'🔍'}</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search UrbanCart"
            placeholderTextColor="#888"
            value={searchQuery}
            onChangeText={setSearchQuery}
            underlineColorAndroid="transparent"
            selectionColor="#F3A847"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Text style={styles.clearIcon}>{'✕'}</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <TouchableOpacity
        style={styles.addressBar}
        onPress={() => setShowAddressModal(true)}
        activeOpacity={0.7}
      >
        <Text style={styles.addressIcon}>{'📍'}</Text>
        <Text style={styles.addressText} numberOfLines={1}>
          Deliver to {user?.firstName || 'User'} - {currentAddr?.address || 'Select your address'}
        </Text>
        <Text style={styles.addressArrow}>{'▸'}</Text>
      </TouchableOpacity>

      <View style={styles.categoryStrip}>
        {CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={[
              styles.categoryChip,
              selectedCategory === cat.name && styles.categoryChipActive,
            ]}
            onPress={() => setSelectedCategory(cat.name)}
          >
            <Text style={styles.categoryIcon}>{cat.icon}</Text>
            <Text
              style={[
                styles.categoryText,
                selectedCategory === cat.name && styles.categoryTextActive,
              ]}
              numberOfLines={1}
            >
              {cat.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.dealsBanner}>
        <Text style={styles.dealsTitle}>Today's Deals</Text>
        <Text style={styles.dealsSubtitle}>Up to 25% off on top brands</Text>
      </View>

      <FlatList
        data={filteredProducts}
        renderItem={renderProductCard}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.productList}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No results found.</Text>
            <Text style={styles.emptySubtext}>Try a different search or browse categories.</Text>
          </View>
        }
      />

      <Modal
        visible={showAddressModal}
        transparent
        animationType="slide"
        onRequestClose={() => {
          setShowAddressModal(false);
          setShowAddForm(false);
        }}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Delivery Address</Text>
              <TouchableOpacity onPress={() => { setShowAddressModal(false); setShowAddForm(false); }}>
                <Text style={styles.modalClose}>{'✕'}</Text>
              </TouchableOpacity>
            </View>

            {!showAddForm ? (
              <>
                {addresses.map((addr, index) => (
                  <TouchableOpacity
                    key={addr.id}
                    style={[
                      styles.addressOption,
                      selectedAddress === index && styles.addressOptionActive,
                    ]}
                    onPress={() => {
                      setSelectedAddress(index);
                      setShowAddressModal(false);
                    }}
                  >
                    <View style={styles.radioOuter}>
                      {selectedAddress === index && <View style={styles.radioInner} />}
                    </View>
                    <View style={styles.addressOptionInfo}>
                      <Text style={styles.addressOptionLabel}>{addr.label}</Text>
                      <Text style={styles.addressOptionText}>{addr.address}</Text>
                    </View>
                  </TouchableOpacity>
                ))}

                <TouchableOpacity
                  style={styles.addAddressButton}
                  onPress={() => setShowAddForm(true)}
                >
                  <Text style={styles.addAddressIcon}>{'+'}</Text>
                  <Text style={styles.addAddressText}>Add a new address</Text>
                </TouchableOpacity>
              </>
            ) : (
              <View style={styles.addFormContainer}>
                <Text style={styles.addFormLabel}>Address Label</Text>
                <TextInput
                  style={styles.addFormInput}
                  placeholder="e.g. Home, Office, etc."
                  placeholderTextColor="#888"
                  value={newLabel}
                  onChangeText={setNewLabel}
                />
                <Text style={styles.addFormLabel}>Full Address</Text>
                <TextInput
                  style={[styles.addFormInput, styles.addFormTextArea]}
                  placeholder="Enter your full delivery address"
                  placeholderTextColor="#888"
                  value={newAddress}
                  onChangeText={setNewAddress}
                  multiline
                  numberOfLines={3}
                />
                <View style={styles.addFormButtons}>
                  <TouchableOpacity
                    style={styles.addFormCancel}
                    onPress={() => { setShowAddForm(false); setNewLabel(''); setNewAddress(''); }}
                  >
                    <Text style={styles.addFormCancelText}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.addFormSave} onPress={handleAddAddress}>
                    <Text style={styles.addFormSaveText}>Save Address</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EAEDED',
  },
  header: {
    backgroundColor: '#131921',
    paddingTop: 8,
    paddingBottom: 10,
    paddingHorizontal: 14,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  headerLogo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ordersButton: {
    padding: 6,
  },
  ordersIcon: {
    fontSize: 24,
  },
  cartButton: {
    position: 'relative',
    padding: 6,
  },
  cartIcon: {
    fontSize: 26,
  },
  cartBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: '#F3A847',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartBadgeText: {
    color: '#131921',
    fontSize: 12,
    fontWeight: 'bold',
  },
  logoutButton: {
    marginLeft: 14,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#888',
  },
  logoutText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 2,
    borderColor: '#F3A847',
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#0F1111',
    padding: 0,
    backgroundColor: '#FFFFFF',
  },
  clearIcon: {
    fontSize: 16,
    color: '#888',
    padding: 4,
  },
  addressBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#37475A',
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  addressIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  addressText: {
    fontSize: 13,
    color: '#FFFFFF',
    flex: 1,
  },
  addressArrow: {
    fontSize: 16,
    color: '#FFFFFF',
    marginLeft: 8,
  },
  categoryStrip: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#DDD',
    paddingHorizontal: 6,
    paddingVertical: 10,
  },
  categoryChip: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: 56,
    marginHorizontal: 3,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#DDD',
  },
  categoryChipActive: {
    backgroundColor: '#131921',
    borderColor: '#131921',
  },
  categoryIcon: {
    fontSize: 20,
    marginBottom: 2,
  },
  categoryText: {
    fontSize: 11,
    color: '#0F1111',
    fontWeight: '600',
  },
  categoryTextActive: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  dealsBanner: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#DDD',
  },
  dealsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0F1111',
  },
  dealsSubtitle: {
    fontSize: 13,
    color: '#CC0C39',
    marginTop: 2,
    fontWeight: '500',
  },
  productList: {
    paddingHorizontal: 4,
    paddingBottom: 20,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  productCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    margin: 4,
    borderRadius: 4,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    borderWidth: 1,
    borderColor: '#E6E6E6',
    overflow: 'hidden',
  },
  imageContainer: {
    backgroundColor: '#FFFFFF',
    padding: 10,
    alignItems: 'center',
  },
  productImage: {
    width: '100%',
    height: 160,
  },
  dealBadge: {
    position: 'absolute',
    top: 6,
    left: 6,
    backgroundColor: '#CC0C39',
    borderRadius: 3,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  dealText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
  },
  productInfo: {
    paddingHorizontal: 10,
    paddingBottom: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    paddingTop: 8,
  },
  productName: {
    fontSize: 13,
    color: '#0F1111',
    lineHeight: 18,
    marginBottom: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  starsRow: {
    flexDirection: 'row',
  },
  star: {
    fontSize: 14,
    marginRight: 1,
  },
  reviewCount: {
    fontSize: 11,
    color: '#007185',
    marginLeft: 4,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  productPrice: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0F1111',
  },
  mrpRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  mrpLabel: {
    fontSize: 11,
    color: '#565959',
  },
  originalPrice: {
    fontSize: 11,
    color: '#565959',
    textDecorationLine: 'line-through',
  },
  deliveryText: {
    fontSize: 11,
    color: '#565959',
    marginTop: 4,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0F1111',
  },
  emptySubtext: {
    fontSize: 13,
    color: '#565959',
    marginTop: 6,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingBottom: 30,
    maxHeight: '70%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#E6E6E6',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0F1111',
  },
  modalClose: {
    fontSize: 20,
    color: '#565959',
    padding: 4,
  },
  addressOption: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  addressOptionActive: {
    backgroundColor: '#F0F8FF',
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#007185',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
    marginTop: 2,
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#007185',
  },
  addressOptionInfo: {
    flex: 1,
  },
  addressOptionLabel: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#0F1111',
    marginBottom: 4,
  },
  addressOptionText: {
    fontSize: 13,
    color: '#565959',
    lineHeight: 19,
  },
  addAddressButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  addAddressIcon: {
    fontSize: 22,
    color: '#007185',
    marginRight: 14,
    fontWeight: 'bold',
  },
  addAddressText: {
    fontSize: 15,
    color: '#007185',
    fontWeight: '600',
  },
  addFormContainer: {
    padding: 18,
  },
  addFormLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0F1111',
    marginBottom: 6,
    marginTop: 10,
  },
  addFormInput: {
    borderWidth: 1,
    borderColor: '#888C8C',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#0F1111',
    backgroundColor: '#FFFFFF',
  },
  addFormTextArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  addFormButtons: {
    flexDirection: 'row',
    marginTop: 18,
    gap: 12,
  },
  addFormCancel: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D5D9D9',
    alignItems: 'center',
    backgroundColor: '#F0F2F2',
  },
  addFormCancelText: {
    fontSize: 14,
    color: '#0F1111',
    fontWeight: '600',
  },
  addFormSave: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: 8,
    backgroundColor: '#FFD814',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FCD200',
  },
  addFormSaveText: {
    fontSize: 14,
    color: '#0F1111',
    fontWeight: 'bold',
  },
});

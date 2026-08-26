import React, { useContext } from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import DashboardScreen from '../screens/DashboardScreen';
import ProductDetailScreen from '../screens/ProductDetailScreen';
import CartScreen from '../screens/CartScreen';
import OrdersScreen from '../screens/OrdersScreen';

const Stack = createNativeStackNavigator();

const HeaderButtons = ({ navigation, showCart = false }) => {
  const { getCartCount } = useContext(CartContext);
  const count = showCart ? getCartCount() : 0;
  return (
    <View style={navStyles.headerRight}>
      {showCart && (
        <TouchableOpacity
          style={navStyles.headerBtn}
          onPress={() => navigation.navigate('Cart')}
        >
          <Text style={navStyles.headerIcon}>{'🛒'}</Text>
          {count > 0 && (
            <View style={navStyles.badge}>
              <Text style={navStyles.badgeText}>{count}</Text>
            </View>
          )}
        </TouchableOpacity>
      )}
      <TouchableOpacity
        style={navStyles.headerBtn}
        onPress={() => navigation.navigate('Dashboard')}
      >
        <Text style={navStyles.headerIcon}>{'🏠'}</Text>
      </TouchableOpacity>
    </View>
  );
};

const navStyles = StyleSheet.create({
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerBtn: {
    marginLeft: 10,
    padding: 4,
    position: 'relative',
  },
  headerIcon: {
    fontSize: 22,
  },
  badge: {
    position: 'absolute',
    top: -2,
    right: -4,
    backgroundColor: '#F3A847',
    borderRadius: 9,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#131921',
    fontSize: 11,
    fontWeight: 'bold',
  },
});

export default function AppNavigator() {
  const { user } = useContext(AuthContext);

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#131921' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      {!user ? (
        <>
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Register"
            component={RegisterScreen}
            options={{ headerShown: false }}
          />
        </>
      ) : (
        <>
          <Stack.Screen
            name="Dashboard"
            component={DashboardScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="ProductDetail"
            component={ProductDetailScreen}
            options={({ navigation }) => ({
              title: 'Product Details',
              headerRight: () => <HeaderButtons navigation={navigation} showCart />,
            })}
          />
          <Stack.Screen
            name="Cart"
            component={CartScreen}
            options={({ navigation }) => ({
              title: 'My Cart',
              headerRight: () => <HeaderButtons navigation={navigation} />,
            })}
          />
          <Stack.Screen
            name="Orders"
            component={OrdersScreen}
            options={({ navigation }) => ({
              title: 'My Orders',
              headerRight: () => <HeaderButtons navigation={navigation} />,
            })}
          />
        </>
      )}
    </Stack.Navigator>
  );
}

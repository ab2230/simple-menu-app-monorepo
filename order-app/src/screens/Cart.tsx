import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, Alert } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, NavigationProp } from '@react-navigation/native';

type RootStackParamList = {
  Orders: undefined;
  // Add other screens as needed
};
import { removeFromCart, updateQuantity, selectCartItems, selectCartTotal, clearCart } from '../reducers/features/cartSlice';
import { addOrder } from '../reducers/features/orderSlice';
import SPACING from '../components/config/Restaurant/SPACING';
import colors from '../components/constants/colors';

const Cart = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const cartItems = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const handleRemoveFromCart = (id: string) => {
    dispatch(removeFromCart(id));
  };

  const handleUpdateQuantity = (id: string, change: number) => {
    const item = cartItems.find((item: any) => item.id === id);
    if (item) {
      const newQuantity = item.quantity + change;
      if (newQuantity > 0) {
        dispatch(updateQuantity({ id, quantity: newQuantity }));
      } else {
        handleRemoveFromCart(id);
      }
    }
  };

  const renderItem = ({ item }: { item: any }) => (
    <View style={styles.cartItem}>
      <Image source={{ uri: item.imgUrl }} style={styles.itemImage} />
      <View style={styles.itemDetails}>
        <Text style={styles.itemName}>{item.title}</Text>
        <Text style={styles.itemPrice}>${item.price.toFixed(2)}</Text>
      </View>
      <View style={styles.quantityContainer}>
        <TouchableOpacity 
          onPress={() => handleUpdateQuantity(item.id, -1)}
          style={styles.quantityButton}
        >
          <Ionicons name="remove" size={20} color={colors.white} />
        </TouchableOpacity>
        <Text style={styles.quantity}>{item.quantity}</Text>
        <TouchableOpacity 
          onPress={() => handleUpdateQuantity(item.id, 1)}
          style={styles.quantityButton}
        >
          <Ionicons name="add" size={20} color={colors.white} />
        </TouchableOpacity>
      </View>
      <TouchableOpacity 
        onPress={() => handleRemoveFromCart(item.id)}
        style={styles.removeButton}
      >
        <Ionicons name="trash" size={24} color={colors.orange} />
      </TouchableOpacity>
    </View>
  );

  const handleCheckout = () => {
    Alert.alert(
      'Confirm Order',
      'Are you sure you want to place this order?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Place Order',
          onPress: () => {
            setIsCheckingOut(true);
            // Add order to order history
            dispatch(addOrder({
              items: [...cartItems],
              total: total
            }));
            // Clear the cart
            dispatch(clearCart());
            // Navigate to Orders screen
            navigation.navigate('Orders');
            setIsCheckingOut(false);
          },
        },
      ],
      { cancelable: false }
    );
  };

  return (
    <View style={styles.container}>
      {cartItems.length > 0 ? (
        <>
          <FlatList
            data={cartItems}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
          />
          <View style={styles.footer}>
            <View style={styles.totalContainer}>
              <Text style={styles.totalText}>Total:</Text>
              <Text style={styles.totalAmount}>${total.toFixed(2)}</Text>
            </View>
            <TouchableOpacity 
              style={[styles.checkoutButton, isCheckingOut && styles.checkoutButtonDisabled]}
              onPress={handleCheckout}
              disabled={isCheckingOut}
            >
              <Text style={styles.checkoutText}>
                {isCheckingOut ? 'Processing...' : 'Proceed to Checkout'}
              </Text>
            </TouchableOpacity>
          </View>
        </>
      ) : (
        <View style={styles.emptyContainer}>
          <Ionicons name="cart-outline" size={80} color={colors.gray} />
          <Text style={styles.emptyText}>Your cart is empty</Text>
          <Text style={styles.emptySubtext}>Add items to get started</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    paddingTop:SPACING * 3
  },
  listContent: {
    padding: SPACING * 2,
    paddingBottom: 100, // Space for the footer
  },
  cartItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING,
    marginBottom: SPACING,
    backgroundColor: colors.white,
    borderRadius: SPACING,
  },
  itemImage: {
    width: 60,
    height: 60,
    borderRadius: SPACING / 2,
    marginRight: SPACING,
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: SPACING / 2,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.primary,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: SPACING,
  },
  quantityButton: {
    backgroundColor: colors.primary,
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantity: {
    marginHorizontal: SPACING,
    fontSize: 16,
    fontWeight: '600',
    minWidth: 20,
    textAlign: 'center',
  },
  removeButton: {
    padding: SPACING / 2,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.white,
    padding: SPACING * 2,
    borderTopWidth: 1,
    borderTopColor: colors.grayLight,
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING,
  },
  totalText: {
    fontSize: 18,
    fontWeight: '600',
  },
  totalAmount: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.primary,
  },
  checkoutButton: {
    backgroundColor: colors.primary,
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  checkoutButtonDisabled: {
    backgroundColor: colors.gray,
    opacity: 0.7,
  },
  checkoutText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING * 2,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: '700',
    marginTop: SPACING * 2,
    color: colors.dark,
  },
  emptySubtext: {
    fontSize: 16,
    color: colors.gray,
    marginTop: SPACING / 2,
  },
});

export default Cart;

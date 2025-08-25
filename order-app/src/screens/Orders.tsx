import React, { useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, Image, StatusBar } from 'react-native';
import { useSelector } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';
import { selectOrders, selectCurrentOrder } from '../reducers/features/orderSlice';
import COLORS from '../components/constants/colors';
import SPACING from '../components/config/Restaurant/SPACING';

const Orders = () => {
  const orders = useSelector(selectOrders);
  const currentOrder = useSelector(selectCurrentOrder);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'preparing':
        return COLORS.orange;
      case 'ready':
        return COLORS.success; // Using success color instead of green
      case 'delivered':
        return COLORS.primary;
      default:
        return COLORS.gray;
    }
  };

  const renderOrderItem = ({ item }: { item: any }) => (
    <View style={styles.orderCard}>
      <View style={styles.orderHeader}>
        <Text style={styles.orderId}>Order #{item.id.slice(-6).toUpperCase()}</Text>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
          <Text style={styles.statusText}>{item.status.charAt(0).toUpperCase() + item.status.slice(1)}</Text>
        </View>
      </View>
      <Text style={styles.orderDate}>
        {new Date(item.orderDate).toLocaleString()}
      </Text>
      <FlatList
        data={item.items}
        keyExtractor={(item) => item.id}
        renderItem={({ item: orderItem }) => (
          <View style={styles.orderItem}>
            <Image source={{ uri: orderItem.imgUrl }} style={styles.itemImage} />
            <View style={styles.itemDetails}>
              <Text style={styles.itemName} numberOfLines={1} ellipsizeMode="tail">
                {orderItem.title}
              </Text>
              <Text style={styles.itemQuantity}>x{orderItem.quantity}</Text>
            </View>
            <Text style={styles.itemPrice}>${(orderItem.price * orderItem.quantity).toFixed(2)}</Text>
          </View>
        )}
      />
      <View style={styles.orderTotal}>
        <Text style={styles.totalText}>Total:</Text>
        <Text style={styles.totalAmount}>${item.total.toFixed(2)}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <Text style={styles.title}>My Orders</Text>
      
      {currentOrder && (
        <View style={styles.currentOrderContainer}>
          <Text style={styles.sectionTitle}>Current Order</Text>
          {renderOrderItem({ item: currentOrder })}
        </View>
      )}

      <Text style={[styles.sectionTitle, { marginTop: SPACING * 2 }]}>
        Order History
      </Text>
      
      {orders.length > 0 ? (
        <FlatList
          data={orders.filter(order => order.id !== currentOrder?.id)}
          renderItem={renderOrderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.orderList}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Ionicons name="receipt-outline" size={80} color={COLORS.gray} />
          <Text style={styles.emptyText}>No orders yet</Text>
          <Text style={styles.emptySubtext}>Your order history will appear here</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    padding: SPACING * 2,
    paddingTop:SPACING * 5,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: SPACING * 2,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.dark,
    marginBottom: SPACING,
  },
  currentOrderContainer: {
    marginBottom: SPACING * 2,
  },
  orderCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: SPACING * 2,
    marginBottom: SPACING * 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING,
  },
  orderId: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.dark,
  },
  statusBadge: {
    paddingHorizontal: SPACING,
    paddingVertical: SPACING / 2,
    borderRadius: 20,
  },
  statusText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '600',
  },
  orderDate: {
    fontSize: 12,
    color: COLORS.gray,
    marginBottom: SPACING,
  },
  orderItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: SPACING / 2,
  },
  itemImage: {
    width: 50,
    height: 50,
    borderRadius: 10,
    marginRight: SPACING,
  },
  itemDetails: {
    flex: 1,
    marginRight: SPACING,
  },
  itemName: {
    fontSize: 14,
    color: COLORS.dark,
    marginBottom: 2,
  },
  itemQuantity: {
    fontSize: 12,
    color: COLORS.gray,
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.dark,
  },
  orderTotal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING,
    paddingTop: SPACING,
    borderTopWidth: 1,
    borderTopColor: COLORS.lightgray,
  },
  totalText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.dark,
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  orderList: {
    paddingBottom: SPACING * 4,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING * 4,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.dark,
    marginTop: SPACING,
  },
  emptySubtext: {
    fontSize: 14,
    color: COLORS.gray,
    marginTop: SPACING / 2,
    textAlign: 'center',
  },
});

export default Orders;

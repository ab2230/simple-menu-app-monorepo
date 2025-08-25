import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
  ActivityIndicator,
  RefreshControl,
  FlatList
} from "react-native";
import React, { useEffect, useState, useCallback } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../reducers/store';
import { addToCart, removeFromCart } from '../reducers/features/cartSlice';
import { fetchMenu, selectMenuCategories, selectMenuStatus, selectMenuError } from '../reducers/features/menuSlice';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { FoodItem as FoodItemType } from '../types/types';
import SPACING from "../components/config/Restaurant/SPACING";
import colors from "../components/constants/colors";
import FoodItem from "../components/FoodItem";


interface MenuCategory {
  id: string;
  title: string;
  items: FoodItemType[];
}

const { width } = Dimensions.get("window");
const ITEM_WIDTH = width / 2 - SPACING * 3;

type RootStackParamList = {
  Menu: undefined;
  MenuDetail: { food: FoodItemType };
};

type MenuScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Menu'>;



const Menu = () => {
  const navigation = useNavigation<MenuScreenNavigationProp>();
  const dispatch = useDispatch<AppDispatch>();
  const categories = useSelector(selectMenuCategories);
  const status = useSelector(selectMenuStatus);
  const error = useSelector(selectMenuError);
  const cartItems = useSelector((state: RootState) => state.cart.items);
  
  const [activeCategory, setActiveCategory] = useState('1');
  const [refreshing, setRefreshing] = useState(false);

  // Log the current state for debugging
  useEffect(() => {
    console.log('Menu status:', status);
    console.log('Categories:', categories);
    if (error) {
      console.error('Menu error:', error);
    }
  }, [status, categories, error]);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchMenu() as any);
    }
  }, [status, dispatch]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    dispatch(fetchMenu())
      .unwrap()
      .then(() => setRefreshing(false))
      .catch((err: Error) => {
        console.error('Failed to refresh menu:', err);
        setRefreshing(false);
      });
  }, [dispatch]);

  const activeCategoryData = categories?.find((cat: MenuCategory) => cat.id === activeCategory) || (categories?.[0] || { items: [] });

  const getItemQuantity = (itemId: string): number => {
    const item = cartItems.find((item) => item.id === itemId);
    return item ? item.quantity : 0;
  };

  const handleAddToCart = (item: FoodItemType) => {
    dispatch(addToCart(item));
  };

  const handleRemoveFromCart = (itemId: string) => {
    dispatch(removeFromCart(itemId));
  };

  const handleItemPress = (item: FoodItemType) => {
    navigation.navigate('MenuDetail', { food: item });
  };

  const renderFoodItem = ({ item }: { item: FoodItemType }) => (
    <FoodItem
      item={item}
      quantity={getItemQuantity(item.id)}
      onAddToCart={handleAddToCart}
      onRemoveFromCart={handleRemoveFromCart}
      onPress={handleItemPress}
    />
  );

  if (status === 'loading' && !refreshing) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (status === 'failed') {
    return (
      <View style={styles.errorContainer}>
        <Ionicons name="sad-outline" size={48} color={colors.danger} style={styles.errorIcon} />
        <Text style={styles.errorText}>Failed to load menu</Text>
        <Text style={styles.errorSubtext}>{error || 'An unknown error occurred'}</Text>
        <TouchableOpacity 
          style={styles.retryButton}
          onPress={() => {
            dispatch(fetchMenu());
          }}
        >
          <Text style={styles.retryButtonText}>Try Again</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollViewContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[colors.primary]}
            tintColor={colors.primary}
          />
        }
      >
        <View style={styles.contentContainer}>
          <View style={styles.titleContainer}>
            <Text style={styles.title}>Our Menu</Text>
          </View>
          
          <ScrollView 
            horizontal 
            style={styles.categoriesScroll} 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesContainer}
          >
            {categories?.map((category: MenuCategory) => (
              <TouchableOpacity
                style={[
                  styles.categoryButton,
                  activeCategory === category.id && styles.categoryButtonActive
                ]}
                key={category.id}
                onPress={() => setActiveCategory(category.id)}
              >
                <Text
                  style={[
                    styles.categoryText,
                    activeCategory === category.id && styles.categoryTextActive
                  ]}
                >
                  {category.title}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
          
          <FlatList
            data={activeCategoryData.items}
            renderItem={renderFoodItem}
            keyExtractor={(item) => item.id}
            numColumns={2}
            columnWrapperStyle={styles.columnWrapper}
            contentContainerStyle={styles.flatListContent}
            showsVerticalScrollIndicator={false}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Menu;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollView: {
    flex: 1,
  },
  scrollViewContent: {
    paddingBottom: SPACING * 10,
  },
  contentContainer: {
    padding: SPACING * 2,
  },
  titleContainer: {
    marginBottom: SPACING * 2,
  },
  title: {
    fontSize: SPACING * 3.5,
    fontWeight: "700",
    color: colors.dark,
  },
  categoriesScroll: {
    marginBottom: SPACING * 2,
  },
  categoriesContainer: {
    paddingHorizontal: SPACING,
  },
  categoryButton: {
    marginRight: SPACING * 2,
    paddingVertical: SPACING,
    paddingHorizontal: SPACING * 1.5,
    borderRadius: SPACING * 2,
    backgroundColor: colors.lightGray,
  },
  categoryButtonActive: {
    backgroundColor: colors.primary + '20', // 20% opacity
  },
  categoryText: {
    fontSize: SPACING * 1.7,
    fontWeight: "600",
    color: colors.gray,
  },
  categoryTextActive: {
    color: colors.primary,
    fontWeight: "700",
  },
  flatListContent: {
    paddingBottom: SPACING * 2,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  errorIcon: {
    marginBottom: 16,
  },
  errorText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.dark,
    marginBottom: 8,
    textAlign: 'center',
  },
  errorSubtext: {
    fontSize: 14,
    color: colors.gray,
    marginBottom: 24,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});
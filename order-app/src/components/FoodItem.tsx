import {
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    Dimensions
  } from "react-native";
  import React from "react";
  import { Ionicons } from "@expo/vector-icons";
  import colors from "../components/constants/colors";
import { FoodItem as FoodItemType } from "../types/types";
import SPACING from "./config/Restaurant/SPACING";


interface FoodItemProps {
    item: FoodItemType;
    quantity: number;
    onAddToCart: (item: FoodItemType) => void;
    onRemoveFromCart: (itemId: string) => void;
    onPress: (item: FoodItemType) => void;
  }
  
  const { width } = Dimensions.get("window");
  const ITEM_WIDTH = width / 2 - SPACING * 3;
const FoodItem: React.FC<FoodItemProps> = ({ 
    item, 
    quantity, 
    onAddToCart, 
    onRemoveFromCart, 
    onPress 
  }) => (
    <View style={styles.menuItem}>
      <TouchableOpacity
        onPress={() => onPress(item)}
        style={styles.itemContainer}
      >
        <View style={styles.imageContainer}>
          <Image
            style={styles.itemImage}
            source={{ uri: item.imgUrl }}
            resizeMode="cover"
          />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.itemTitle} numberOfLines={1}>
            {item.title}
          </Text>
          <Text style={styles.itemPrice}>
            ${item.price.toFixed(2)}
          </Text>
        </View>
      </TouchableOpacity>
      
      <View style={styles.actionContainer}>
        {quantity > 0 ? (
          <View style={styles.quantityContainer}>
            <TouchableOpacity 
              style={styles.quantityButton}
              onPress={() => onRemoveFromCart(item.id)}
            >
              <Ionicons name="remove" size={16} color={colors.white} />
            </TouchableOpacity>
            <Text style={styles.quantityText}>{quantity}</Text>
            <TouchableOpacity 
              style={styles.quantityButton}
              onPress={() => onAddToCart(item)}
            >
              <Ionicons name="add" size={16} color={colors.white} />
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity 
            style={styles.addButton}
            onPress={() => onAddToCart(item)}
          >
            <Text style={styles.addButtonText}>Add to Cart</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  export default FoodItem;
  const styles = StyleSheet.create({
    menuItem: {
      width: ITEM_WIDTH,
      marginBottom: SPACING * 3,
      backgroundColor: colors.white,
      borderRadius: SPACING * 2,
      overflow: 'hidden',
      shadowColor: "#000",
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 3,
      elevation: 3,
    },
    itemContainer: {
      width: '100%',
    },
    imageContainer: {
      width: ITEM_WIDTH,
      height: ITEM_WIDTH,
      overflow: 'hidden',
    },
    itemImage: {
      width: '100%',
      height: '100%',
    },
    textContainer: {
      padding: SPACING,
    },
    itemTitle: {
      fontSize: SPACING * 1.7,
      fontWeight: "700",
      marginBottom: SPACING / 2,
      color: colors.dark,
    },
    itemPrice: {
      fontSize: SPACING * 1.6,
      fontWeight: "600",
      color: colors.primary,
    },
    actionContainer: {
      paddingHorizontal: SPACING,
      paddingBottom: SPACING,
    },
    quantityContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: colors.primary + '20',
      borderRadius: SPACING,
      padding: SPACING / 2,
    },
    quantityButton: {
      width: SPACING * 3,
      height: SPACING * 3,
      borderRadius: SPACING * 1.5,
      backgroundColor: colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
    },
    quantityText: {
      color: colors.dark,
      fontSize: SPACING * 1.6,
      fontWeight: '700',
      minWidth: SPACING * 2,
      textAlign: 'center',
    },
    addButton: {
      backgroundColor: colors.primary,
      borderRadius: SPACING,
      paddingVertical: SPACING,
      justifyContent: 'center',
      alignItems: 'center',
    },
    addButtonText: {
      color: colors.white,
      fontSize: SPACING * 1.5,
      fontWeight: '600',
    },
  });
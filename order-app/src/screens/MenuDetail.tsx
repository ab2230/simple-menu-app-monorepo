import React from 'react';
import { 
  Dimensions, 
  ImageBackground, 
  SafeAreaView, 
  ScrollView, 
  StyleSheet, 
  Text, 
  TouchableOpacity, 
  View 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../reducers/store';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { addToCart, removeFromCart, selectCartItemQuantity } from '../reducers/features/cartSlice';
import SPACING from '../components/config/Restaurant/SPACING';
import colors from '../components/constants/colors';
import { FoodItem } from '../types/types';

const { height } = Dimensions.get("window");

type RootStackParamList = {
  Menu: undefined;
  MenuDetail: { food: FoodItem };
};

type MenuDetailScreenProps = NativeStackScreenProps<RootStackParamList, 'MenuDetail'>;



const MenuDetail: React.FC<MenuDetailScreenProps> = ({ route, navigation }) => {
  const { food } = route.params;
  const dispatch = useDispatch<AppDispatch>();
  const quantity = useSelector((state: RootState) => 
    selectCartItemQuantity(state, food.id)
  ) || 0;

  const handleAddToCart = () => {
    dispatch(addToCart(food));
  };

  const handleRemoveFromCart = () => {
    dispatch(removeFromCart(food.id));
  };

  return (
    <>
      <ScrollView>
        <View>
          <ImageBackground
            style={{
              padding: SPACING * 2,
              height: height / 2.5,
              paddingTop: SPACING * 4,
              flexDirection: "row",
              justifyContent: "space-between",
            }}
            source={{uri: food.imgUrl}}
          >
              <TouchableOpacity
                style={{
                  height: SPACING * 4.5,
                  width: SPACING * 4.5,
                  backgroundColor: colors.white,
                  justifyContent: "center",
                  alignItems: "center",
                  borderRadius: SPACING * 2.5,
                }}
                onPress={() => navigation.goBack()}
              >
                <Ionicons
                  name="arrow-back"
                  size={SPACING * 2.5}
                  color={colors.gray}
                />
              </TouchableOpacity>
            <TouchableOpacity
              style={{
                height: SPACING * 4.5,
                width: SPACING * 4.5,
                backgroundColor: colors.white,
                justifyContent: "center",
                alignItems: "center",
                borderRadius: SPACING * 2.5,
              }}
            >
              <Ionicons name="share" size={SPACING * 2.5} color={colors.gray} />
            </TouchableOpacity>
          </ImageBackground>
          <View
            style={{
              padding: SPACING * 2,
              paddingTop: SPACING * 3,
              marginTop: -SPACING * 3,
              borderTopLeftRadius: SPACING * 3,
              borderTopRightRadius: SPACING * 3,
              backgroundColor: colors.white,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                marginBottom: SPACING * 3,
                alignItems: "center",
              }}
            >
              <View style={{ width: "70%" }}>
                <Text
                  style={{
                    fontSize: SPACING * 3,
                    color: colors.black,
                    fontWeight: "700",
                  }}
                >
                  {food.title}
                </Text>
              </View>
              <View
                style={{
                  padding: SPACING,
                  paddingHorizontal: SPACING * 3,
                  backgroundColor: colors.orange,
                  flexDirection: "row",
                  borderRadius: SPACING,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <Ionicons name="star" size={20} color={colors.orange} />
                  <Text style={{ marginLeft: 5 }}>4.5</Text>
                </View>
              </View>
            </View>
            <View
              style={{ flexDirection: "row", justifyContent: "space-between" }}
            >
              <View
                style={{
                  padding: SPACING,
                  paddingHorizontal: SPACING * 2,
                  backgroundColor: colors.lightgray,
                  flexDirection: "row",
                  borderRadius: SPACING,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <Ionicons name="time-outline" size={20} color={colors.gray} />
                  <Text style={{ marginLeft: 5 }}>20-30 min</Text>
                </View>
              </View>
            </View>
            <View style={{ marginVertical: SPACING * 3 }}>
              <Text
                style={{
                  fontSize: SPACING * 2,
                  fontWeight: "700",
                  color: colors.dark,
                }}
              >
                Ingredients
              </Text>
              <View style={{ flexDirection: "row", flexWrap: "wrap", marginTop: SPACING }}>
                {['Fresh', 'Organic', 'Homemade'].map((ingredient, index) => (
                  <View
                    key={index}
                    style={{
                      padding: SPACING / 2,
                      backgroundColor: colors.lightgray,
                      borderRadius: SPACING / 2,
                      marginRight: SPACING,
                      marginBottom: SPACING,
                    }}
                  >
                    <Text style={{ fontSize: SPACING * 1.5 }}>{ingredient}</Text>
                  </View>
                ))}
              </View>
            </View>
            <Text
              style={{
                fontSize: SPACING * 2,
                fontWeight: "700",
                color: colors.dark,
              }}
            >
              Description
            </Text>
            <Text
              style={{
                fontSize: SPACING * 1.8,
                color: colors.gray,
                lineHeight: SPACING * 3,
                marginBottom: SPACING * 2,
              }}
            >
              {route.params.food.description}
            </Text>
          </View>
          <View style={styles.actionContainer}>
            {quantity > 0 ? (
              <View style={styles.quantityContainer}>
                <TouchableOpacity 
                  style={styles.quantityButton}
                  onPress={handleRemoveFromCart}
                >
                  <Ionicons name="remove" size={20} color={colors.white} />
                </TouchableOpacity>
                <Text style={styles.quantityText}>{quantity}</Text>
                <TouchableOpacity 
                  style={styles.quantityButton}
                  onPress={handleAddToCart}
                >
                  <Ionicons name="add" size={20} color={colors.white} />
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity
                style={styles.addButton}
                onPress={handleAddToCart}
              >
                <Ionicons name="cart" size={20} color={colors.white} style={styles.cartIcon} />
                <Text style={styles.addButtonText}>Add to Cart</Text>
                <Text style={styles.priceText}>${food.price.toFixed(2)}</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </ScrollView>
    </>
  );
};

export default MenuDetail;

const styles = StyleSheet.create({
  actionContainer: {
    marginTop: SPACING * 2,
    paddingHorizontal: SPACING,
  },
  addButton: {
    backgroundColor: colors.primary,
    padding: SPACING * 1.5,
    borderRadius: SPACING,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonText: {
    color: colors.white,
    fontSize: SPACING * 1.8,
    fontWeight: '700',
    marginLeft: SPACING / 2,
  },
  priceText: {
    color: colors.white,
    fontSize: SPACING * 1.8,
    fontWeight: '700',
    marginLeft: 'auto',
  },
  cartIcon: {
    marginRight: SPACING / 2,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: SPACING,
    padding: SPACING,
  },
  quantityButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: SPACING,
  },
  quantityText: {
    color: colors.white,
    fontSize: SPACING * 2,
    fontWeight: '700',
    minWidth: 30,
    textAlign: 'center',
  },
});
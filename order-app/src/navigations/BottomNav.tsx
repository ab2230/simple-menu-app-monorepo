import { Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from '@expo/vector-icons/Ionicons';
import COLORS from '../components/constants/colors';
import StackNavMenu from './StackNavMenu';
import Cart from '../screens/Cart';
import Orders from '../screens/Orders';
import { useSelector } from 'react-redux';
import { selectCartItems } from '../reducers/features/cartSlice';

const BottomNav = () => {
  const Tab = createBottomTabNavigator();
  const menuName = 'MenuStack';
  const cartName = 'Cart';
  const ordersName = 'Orders';
  const cartItems = useSelector(selectCartItems);
  return (
    <Tab.Navigator
    initialRouteName={menuName}
    screenOptions={({route}) => ({
      headerShown: false,
      tabBarActiveTintColor: COLORS.primary,
      tabBarInactiveTintColor: COLORS.gray,
      tabBarInactiveBackgroundColor: COLORS.lightgray,
      tabBarActiveBackgroundColor: COLORS.lightgray,
      tabBarLabelStyle: { paddingBottom: 10, fontSize: 10},
      tabBarStyle: {padding:10, height:70, alignItems: 'center', justifyContent:'center'},
      tabBarIcon: ({focused, color, size}) => {
        let iconName: keyof typeof Ionicons.glyphMap;
        let rn = route.name;
        if (rn === menuName) {
          iconName = focused ? 'restaurant' : 'restaurant-outline';
        } else if (rn === cartName) {
          iconName = focused ? 'cart' : 'cart-outline';
        } else if (rn === ordersName) {
          iconName = focused ? 'receipt' : 'receipt-outline';
        } else {
          iconName = focused ? 'globe' : 'globe-outline';
        }
        return <Ionicons name={iconName} size={size} color={color} />
      },
      tabBarLabel: ({ focused, color }) => {
        let label;
        let rn = route.name;
         if (rn === menuName) {
          label = 'Menu';
        } else if (rn === cartName) {
          label = 'Cart';
        } else if (rn === ordersName) {
          label = 'Orders';
        } else {
          label = 'Explore';
        }
        return <Text style={{ color }}>{label}</Text>;
      },
    })}
    >
      <Tab.Screen 
        name={menuName} 
        component={StackNavMenu} 
      />
      <Tab.Screen 
        name={cartName} 
        component={Cart} 
        options={{
          tabBarBadge: cartItems.length > 0 ? cartItems.length : undefined,
          tabBarBadgeStyle: { backgroundColor: COLORS.primary },
        }}
      />
      <Tab.Screen 
        name={ordersName} 
        component={Orders} 
      />
    </Tab.Navigator>
  )
}

export default BottomNav

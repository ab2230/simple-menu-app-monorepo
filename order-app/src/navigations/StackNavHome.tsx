import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from '../screens/Home';
import DetailScreen from '../screens/DetailScreen';
import HomeSeeAll from '../screens/HomeSeeAll';
/**
 * Stack navigator for Items screen and details.
 */
const StackNavInventory = () => {
  const Stack = createNativeStackNavigator();
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="DetailScreen" component={DetailScreen}/>
      <Stack.Screen name='SeeAll' component={HomeSeeAll}/>
    </Stack.Navigator>
  );
};

export default StackNavInventory;
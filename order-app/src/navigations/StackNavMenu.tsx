import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Menu from '../screens/Menu';
import MenuDetail from '../screens/MenuDetail';

/**
 * Stack navigator for Menu purpose.
 *
 */
export default function StackNavMenu() {
  const Stack = createNativeStackNavigator();
  return (
    <Stack.Navigator screenOptions={{
      headerShown: false,
    }}
    >
      <Stack.Screen name="MenuScreen" component={Menu}/>
      <Stack.Screen name="MenuDetail" component={MenuDetail}/>
    </Stack.Navigator>
  );
}
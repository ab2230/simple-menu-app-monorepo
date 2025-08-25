import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { NavigationContainer } from '@react-navigation/native';
import BottomNav from './navigations/BottomNav';

const Router = () => {
  return (
      <NavigationContainer>
          <BottomNav /> 
      </NavigationContainer>
  )
}

export default Router

const styles = StyleSheet.create({})
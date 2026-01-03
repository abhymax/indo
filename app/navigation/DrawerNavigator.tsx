import {StyleSheet, Text, View} from 'react-native';
import React, {FC, useState} from 'react';
import {createDrawerNavigator} from '@react-navigation/drawer';
import TabNavigator from './TabNavigator';
import {screenName} from './screenName';
import CustomDrawer from './CustomDrawer';

const Drawer = createDrawerNavigator();
const DrawerNavigator: FC = (props: any) => {
  const {navigation} = props;
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: false,
      }}
      drawerContent={(drawerProps: any) => <CustomDrawer {...drawerProps} />}>
      <Drawer.Screen name={screenName.tabNavigator} component={TabNavigator} />
    </Drawer.Navigator>
  );
};

export default DrawerNavigator;

const styles = StyleSheet.create({});

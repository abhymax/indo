import {View, Text, StyleSheet, Platform} from 'react-native';
import React, {FC, useCallback} from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {screenName} from './screenName';
import Scan from '../modules/Scan';
import Profile from '../modules/Profile';
import Chat from '../modules/Chat';
import EventActive from '../../assets/images/eventActive.svg';
import EventUnActive from '../../assets/images/eventUnActive.svg';
import ScanActive from '../../assets/images/scanActive.svg';
import ScanUnActive from '../../assets/images/scanUnActive.svg';
import ProfileActive from '../../assets/images/profileActive.svg';
import ProfileUnActive from '../../assets/images/profileUnActive.svg';
import ChatActive from '../../assets/images/chatActive.svg';
import ChatUnActive from '../../assets/images/chatUnActive.svg';
import {perfectSize} from '../core/genericUtils';
import {colors, fontFamily} from '../styles';
import {en} from '../core/en';
import EventUser from '../modules/EventUser';
import ExhibitorDetail from '../modules/ExhibitorDetail';
import ChangePassword from '../modules/ChangePassword';
import {getCurrentRoute} from './RootNavigation';

const Tab = createBottomTabNavigator();
const TabNavigator: FC = (props: any) => {
  const {navigation} = props;

  const iconHandler = useCallback((values: any) => {
    const {focused, children} = values;
    switch (children) {
      case 'first':
        return (
          <View style={styles.iconContainer}>
            {focused ? (
              <EventActive {...styles.iconSize} />
            ) : (
              <EventUnActive {...styles.iconSize} />
            )}

            <Text
              style={{
                ...styles.iconLabel,
                color: focused ? colors.red : colors.lightGray,
              }}>
              {en.event}
            </Text>
          </View>
        );

      case 'second':
        return (
          <View style={styles.iconContainer}>
            {focused || getCurrentRoute() === screenName.exhibitorDetail ? (
              <ScanActive {...styles.iconSize} />
            ) : (
              <ScanUnActive {...styles.iconSize} />
            )}

            <Text
              style={{
                ...styles.iconLabel,
                color:
                  focused || getCurrentRoute() === screenName.exhibitorDetail
                    ? colors.red
                    : colors.lightGray,
              }}>
              {en.scan}
            </Text>
          </View>
        );
      case 'third':
        return (
          <View style={styles.iconContainer}>
            {focused || getCurrentRoute() === screenName.changePassword ? (
              <ProfileActive {...styles.iconSize} />
            ) : (
              <ProfileUnActive {...styles.iconSize} />
            )}

            <Text
              style={{
                ...styles.iconLabel,
                color:
                  focused || getCurrentRoute() === screenName.changePassword
                    ? colors.red
                    : colors.lightGray,
              }}>
              {en.profile}
            </Text>
          </View>
        );

      case 'fourth':
        return (
          <View style={styles.iconContainer}>
            {focused ? (
              <ChatActive {...styles.iconSize} />
            ) : (
              <ChatUnActive {...styles.iconSize} />
            )}

            <Text
              style={{
                ...styles.iconLabel,
                color: focused ? colors.red : colors.lightGray,
              }}>
              {en.chat}
            </Text>
          </View>
        );
    }
  }, []);

  return (
    <Tab.Navigator
      initialRouteName={screenName.eventUser}
      screenOptions={{
        headerShown: false,
        // tabBarStyle: {
        //   height: Platform.OS === 'ios' ? perfectSize(80) : perfectSize(65),
        //   paddingTop: Platform.OS === 'ios' ? perfectSize(10) : undefined,
        // },
        headerShadowVisible: false,
        tabBarShowLabel: false,
      }}>
      <Tab.Screen
        name={screenName.eventUser}
        component={EventUser}
        options={{
          tabBarIcon: data => iconHandler({...data, children: 'first'}),
        }}
      />
      <Tab.Screen
        name={screenName.scan}
        component={Scan}
        options={{
          tabBarIcon: data => iconHandler({...data, children: 'second'}),
        }}
      />
      <Tab.Screen
        name={screenName.profile}
        component={Profile}
        options={{
          tabBarIcon: data => iconHandler({...data, children: 'third'}),
        }}
      />
      <Tab.Screen
        name={screenName.chat}
        component={Chat}
        options={{
          tabBarIcon: data => iconHandler({...data, children: 'fourth'}),
        }}
      />
      <Tab.Screen
        name={screenName.exhibitorDetail}
        component={ExhibitorDetail}
        options={{
          tabBarButton: () => false,
        }}
      />
      <Tab.Screen
        name={screenName.changePassword}
        component={ChangePassword}
        options={{
          tabBarButton: () => false,
        }}
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;

const styles = StyleSheet.create({
  iconContainer: {
    alignItems: 'center',
    gap: perfectSize(2),
  },
  iconSize: {
    height: perfectSize(23),
    width: perfectSize(23),
  },
  iconLabel: {
    fontSize: perfectSize(12),
    fontFamily: fontFamily.robotoRegular,
    lineHeight: perfectSize(16),
    color: colors.red,
    textAlign: 'center',
  },
});

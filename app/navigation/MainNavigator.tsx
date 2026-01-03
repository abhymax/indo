import * as React from 'react';
import {View, Text, StatusBar, Platform} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import UserTypeScreen from '../modules/auth/UserTypeScreen';
import {screenName} from './screenName';
import Login from '../modules/auth/Login';
import {colors} from '../styles';
import SignUp from '../modules/auth/SignUp';
import VerifyOtp from '../modules/auth/VerifyOtp';
import DrawerNavigator from './DrawerNavigator';
import {navigationRef} from './RootNavigation';
import Chatting from '../modules/Chatting';
import ForgotPassword from '../modules/auth/ForgotPassword';
import {RootState} from '../redux';
import {useSelector} from 'react-redux';
import Profile from '../modules/Profile';
import EditProfile from '../modules/auth/EditProfile';

const Stack = createNativeStackNavigator();

const MainNavigator = () => {
  const profileData = useSelector(
    (state: RootState) => state.profile.profileData,
  );
  const remember = useSelector((state: RootState) => state.profile.remember);
  console.log(profileData, 'profileData=====');

  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator
        screenOptions={{
          headerShadowVisible: false,
          headerBackVisible: false,
          headerShown: false,
          headerStyle: {backgroundColor: 'white'}, // Set header background color to white
        }}
        initialRouteName={screenName.drawerNavigator}>
        {profileData && profileData?.api_token ? (
          <Stack.Group>
            {profileData?.profileUpdate === 0 ? (
              <Stack.Screen
                name={screenName.editProfile}
                component={EditProfile}
              />
            ) : (
              <Stack.Screen
                name={screenName.drawerNavigator}
                component={DrawerNavigator}
              />
            )}
            <Stack.Screen name={screenName.chatting} component={Chatting} />
          </Stack.Group>
        ) : (
          <Stack.Group>
            {remember && (
              <Stack.Screen name={screenName.loginScreen} component={Login} />
            )}

            <Stack.Screen
              name={screenName.userTypeScreen}
              component={UserTypeScreen}
            />
            {!remember && (
              <Stack.Screen name={screenName.loginScreen} component={Login} />
            )}
            <Stack.Screen name={screenName.signUpScreen} component={SignUp} />
            <Stack.Screen name={screenName.verifyOtp} component={VerifyOtp} />
            <Stack.Screen
              name={screenName.forgotPassword}
              component={ForgotPassword}
            />
          </Stack.Group>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default React.memo(MainNavigator);

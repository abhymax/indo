import React, {FC, memo, useEffect, useState} from 'react';
import {View} from 'react-native';
import MainNavigator from './navigation/MainNavigator';
import SplashScreen from './modules/auth/SplashScreen';
import {colors} from './styles';
import FlashMessage from 'react-native-flash-message';
import CustomLoader from './components/CustomLoader';
import {getAsyncData} from './services/asyncServices';
import {constants} from './core/constants';
import {dispatch} from './redux';
import {
  setProfileData,
  setRemember,
  setUserType,
} from './redux/modules/profileSlice';
import {googleConfiguration} from './services/authServices';

const App: FC = () => {
  const [splashVisible, setSplashVisible] = useState(true);
  const getUser = React.useCallback(async () => {
    try {
      const remember = await getAsyncData(constants.remember);
      if (remember) {
        dispatch(setRemember(remember));
      }
      const userType = await getAsyncData(constants.userType);
      console.log('remember ====>', remember, userType);
      if (userType) {
        dispatch(setUserType(userType));
      }
      const user = await getAsyncData(constants.userData);
      if (user) {
        dispatch(setProfileData(user));
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  }, [dispatch]);
  useEffect(() => {
    getUser()
      .then(() => {})
      .finally(() => {
        setTimeout(() => {
          setSplashVisible(false); // Hide splash screen after 2 seconds
        }, 2500);
      });

    googleConfiguration();
  }, [getUser]);

  return (
    <View style={{flex: 1, backgroundColor: colors.white}}>
      {splashVisible ? <SplashScreen /> : <MainNavigator />}
      <CustomLoader />
      <FlashMessage duration={3000} color={colors.white} />
    </View>
  );
};

export default memo(App);

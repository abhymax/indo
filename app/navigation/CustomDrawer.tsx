import {
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {FC, useCallback, useEffect, useState} from 'react';
import {DrawerContentScrollView} from '@react-navigation/drawer';
import {colors, fontFamily} from '../styles';
import BackArrow from '../../assets/images/backArrow.svg';
import RightArrow from '../../assets/images/rightArrow.svg';
import {opacity, perfectSize} from '../core/genericUtils';
import CustomAppButton from '../components/CustomAppButton';
import {en} from '../core/en';
import {screenName} from './screenName';
import FastImage from 'react-native-fast-image';
import {images} from '../../assets/images';
import {useSelector} from 'react-redux';
import {RootState, dispatch} from '../redux';
import {removeAsyncData} from '../services/asyncServices';
import {constants} from '../core/constants';
import {
  profileReset,
  rememberReset,
  userTypeReset,
} from '../redux/modules/profileSlice';
import {logoutAPI} from '../services/authServices';
const CustomDrawer: FC = (props: any) => {
  const {navigation} = props;

  const [userData, setUserData] = useState({
    profile: images.dummyProfile,
    name: '',
  });

  const profileData = useSelector(
    (state: RootState) => state.profile.profileData,
  );

  const updateName = newName => {
    setUserData(prevUserData => ({
      ...prevUserData,
      name: newName,
    }));
  };
  useEffect(() => {
    const newName = 'Arjunp';
    if (userData.name !== newName) {
      updateName(newName);
    }
  }, [userData.name]);
  const drawerOptions = [
    {
      id: 1,
      title: en.bookAStand,
      screenName: '',
    },
    {
      id: 2,
      title: en.scan,
      screenName: screenName.scan,
    },
    {
      id: 3,
      title: en.QRScan,
      screenName: screenName.scan,
    },
    {
      id: 4,
      title: en.chat,
      screenName: screenName.chat,
    },
    {
      id: 5,
      title: en.editProfile,
      screenName: screenName.profile,
    },
    {
      id: 6,
      title: en.changePassword,
      screenName: screenName.changePassword,
    },
  ];

  const logoutHandler = useCallback(() => {
    logoutAPI();
  }, []);

  return (
    <View style={styles.container}>
      <SafeAreaView />

      <TouchableOpacity
        style={{marginTop: perfectSize(16), marginLeft: perfectSize(10)}}
        onPress={() => {
          navigation?.closeDrawer();
        }}>
        <BackArrow height={perfectSize(22)} width={perfectSize(22)} />
      </TouchableOpacity>

      <FastImage source={userData?.profile} style={styles.imgProfile} />

      <Text style={styles.lblUserName}>{userData?.name}</Text>

      <ScrollView
        {...props}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}>
        <View
          style={{
            rowGap: perfectSize(1),
            marginTop: perfectSize(56),
          }}>
          {drawerOptions?.map((item, index) => {
            return (
              <TouchableOpacity
                key={index}
                activeOpacity={opacity}
                style={{
                  ...styles.btnDrawerOption,
                  borderTopLeftRadius: index === 0 ? perfectSize(10) : 0,
                  borderTopRightRadius: index === 0 ? perfectSize(10) : 0,
                  borderBottomLeftRadius:
                    index === drawerOptions.length - 1 ? perfectSize(10) : 0,
                  borderBottomRightRadius:
                    index === drawerOptions.length - 1 ? perfectSize(10) : 0,
                }}
                onPress={() => {
                  navigation.navigate(item?.screenName, {title: item.title});
                }}>
                <Text style={styles.lblDrawerOption}>{item?.title}</Text>
                <RightArrow height={perfectSize(18)} width={perfectSize(18)} />
              </TouchableOpacity>
            );
          })}
        </View>

        <CustomAppButton
          textValue={en.signOut}
          viewstyle={{
            marginTop: perfectSize(30),
            marginHorizontal: perfectSize(18),
            marginBottom: perfectSize(15),
          }}
          onPress={logoutHandler}
        />
      </ScrollView>
    </View>
  );
};

export default CustomDrawer;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  lblUserName: {
    fontFamily: fontFamily.OswaldRegular,
    fontSize: perfectSize(20),
    lineHeight: perfectSize(28),
    marginTop: perfectSize(27),
    color: colors.black,
    textAlign: 'center',
    alignSelf: 'center',
  },
  lblDrawerOption: {
    color: colors.black,
    fontSize: perfectSize(14),
    lineHeight: perfectSize(20),
    fontFamily: fontFamily.robotoRegular,
  },
  btnDrawerOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.lightYellow,
    paddingLeft: perfectSize(19),
    marginHorizontal: perfectSize(15),
    paddingRight: perfectSize(10),
    paddingVertical: perfectSize(13),
  },
  imgProfile: {
    height: perfectSize(100),
    width: perfectSize(100),
    borderRadius: perfectSize(10),
    alignSelf: 'center',
    marginTop: perfectSize(48),
  },
});

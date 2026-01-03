import React, {FC, memo, useCallback, useState} from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import IFKA from '../../../assets/images/ifka.svg';
import UNCHECK from '../../../assets/images/unCheck.svg';
import CHECK from '../../../assets/images/check.svg';

import {opacity, perfectSize, updateStatusBar} from '../../core/genericUtils';
import {colors, fontFamily} from '../../styles';
import {en} from '../../core/en';
import CustomAppButton from '../../components/CustomAppButton';
import {useFocusEffect} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {setRemember, setUserType} from '../../redux/modules/profileSlice';
import {RootState, dispatch} from '../../redux';
import {setAsyncData} from '../../services/asyncServices';
import {constants} from '../../core/constants';

const UserTypeScreen: FC = (props: any) => {
  // const [showImage, setShowImage] = useState(false);
  const showImage = useSelector((state: RootState) => state.profile.remember);
  const userTypeList = [
    {
      title: en.Exhibitor,
      value: 'exhibitor',
    },
    {
      title: en.DomesticImporter,
      value: 'domestic-importer',
    },
    {
      title: en.InternationalImporter,
      value: 'international-importer',
    },
    {
      title: en.Delegates,
      value: 'delegate',
    },
    {
      title: en.Visitors,
      value: 'visitor',
    },
    {
      title: en.Vendors,
      value: 'vendors',
    },
  ];

  useFocusEffect(
    useCallback(() => {
      updateStatusBar(colors.bgcolor, 'dark-content');
    }, []),
  );
  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <IFKA style={styles.imageView} />
        <Text style={styles.textChooseYour}>{en.Chooseyour}</Text>

        <View style={{marginTop: perfectSize(40)}}>
          {userTypeList?.map((item, index) => {
            return (
              <CustomAppButton
                key={index}
                onPress={() => {
                  dispatch(setUserType(item?.value));
                  setAsyncData(constants.userType, item?.value);
                  props.navigation.navigate('Login');
                }}
                viewstyle={{marginTop: perfectSize(16)}}
                textValue={item?.title}
              />
            );
          })}
        </View>

        <View style={styles.viewRememberMyChoice}>
          <TouchableOpacity
            activeOpacity={opacity}
            onPress={() => {
              dispatch(setRemember(!showImage));
              setAsyncData(constants.remember, !showImage);
              // setShowImage(!showImage);
            }}>
            {showImage ? <UNCHECK /> : <CHECK />}
          </TouchableOpacity>
          <Text style={styles.textRememberMyChoice}>{en.RememberMyChoice}</Text>
        </View>
      </ScrollView>
    </View>
  );
};
export default memo(UserTypeScreen);

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgcolor,
  },
  imageView: {
    alignSelf: 'center',
    marginTop: perfectSize(73),
  },
  textChooseYour: {
    marginTop: perfectSize(36),
    color: colors.black,
    textAlign: 'center',
    fontSize: 24,
    lineHeight: perfectSize(32),
    fontFamily: fontFamily.OswaldRegular,
  },
  viewRememberMyChoice: {
    flexDirection: 'row',
    marginTop: perfectSize(47),
    marginHorizontal: perfectSize(27),
    alignItems: 'center',
    marginBottom: perfectSize(50),
  },
  textRememberMyChoice: {
    marginLeft: perfectSize(14),
    fontFamily: fontFamily.robotoBold,
    fontSize: 16,
    lineHeight: perfectSize(24),
    color: colors.black,
  },
});

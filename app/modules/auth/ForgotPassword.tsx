import React, {FC, memo, useCallback, useRef, useState} from 'react';
import {StatusBar, StyleSheet, Text, View} from 'react-native';
import {colors, fontFamily} from '../../styles';
import IFKA from '../../../assets/images/ifka.svg';
import EMAILICON from '../../../assets/images/emailcon.svg';

import {perfectSize, updateStatusBar} from '../../core/genericUtils';
import {en} from '../../core/en';
import CustomeTextInput from '../../components/CustomeTextInput';
import CustomAppButton from '../../components/CustomAppButton';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {screenName} from '../../navigation/screenName';
import {useFocusEffect} from '@react-navigation/native';
import {forgotPasswordAPI} from '../../services/authServices';
import {useSelector} from 'react-redux';
import {RootState} from '../../redux';
import {Formik} from 'formik';
import {forgotPasswordValidationSchema} from '../../core/formikValidationSchema';

const initialValues = {
  email: '',
};
const ForgotPassword: FC = (props: any) => {
  const {navigation} = props;
  const formikRef = useRef<any>(null);

  const userType = useSelector((state: RootState) => state.profile.userType);

  const forgotPasswordHandler = useCallback((args: any) => {
    forgotPasswordAPI({
      email: args.email,
      type: userType,
    });
  }, []);

  useFocusEffect(
    useCallback(() => {
      updateStatusBar(colors.bgcolor, 'dark-content');
    }, []),
  );
  return (
    <View style={{flex: 1, backgroundColor: colors.bgcolor}}>
      <Formik
        innerRef={formikRef}
        initialValues={initialValues}
        validationSchema={forgotPasswordValidationSchema}
        onSubmit={forgotPasswordHandler}>
        {({
          values,
          errors,
          touched,
          handleChange,
          handleBlur,
          handleSubmit,
        }) => (
          <KeyboardAwareScrollView
            showsHorizontalScrollIndicator={false}
            showsVerticalScrollIndicator={false}
            nestedScrollEnabled={true}
            extraScrollHeight={0}
            keyboardShouldPersistTaps="handled"
            enableOnAndroid={false}>
            <View>
              <IFKA style={styles.imageView} />
              <Text style={styles.textChooseYour}>{en.forgotP}</Text>
            </View>

            <CustomeTextInput
              viewStyles={{marginTop: perfectSize(20)}}
              placeholder={en.enterEmail}
              Icon={EMAILICON}
              keyboardType="email-address"
              value={values.email}
              onChangeText={handleChange('email')}
            />
            {touched.email && errors.email && (
              <Text style={styles.errorText}>{errors.email}</Text>
            )}
            <CustomAppButton
              viewstyle={{marginTop: perfectSize(30)}}
              textstyle={{lineHeight: perfectSize(28)}}
              textValue={en.send}
              onPress={handleSubmit}
            />

            <Text style={styles.textSignup}>
              {en.backTo}

              <Text
                onPress={() => {
                  navigation.navigate(screenName.loginScreen);
                }}
                style={{color: colors.yellow}}>
                {' '}
                {en.login}
              </Text>
            </Text>
          </KeyboardAwareScrollView>
        )}
      </Formik>
    </View>
  );
};

export default memo(ForgotPassword);

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  imageView: {
    alignSelf: 'center',
    marginTop: perfectSize(73),
  },
  textChooseYour: {
    marginTop: perfectSize(36),
    color: colors.black2,
    textAlign: 'center',
    fontSize: 24,
    lineHeight: perfectSize(32),
    fontFamily: fontFamily.OswaldRegular,
  },

  textSignup: {
    marginTop: perfectSize(55),
    marginBottom: perfectSize(25),
    textAlign: 'center',
    color: colors.black3,
    fontFamily: fontFamily.robotoRegular,
    fontSize: 14,
    lineHeight: perfectSize(20),
  },
  errorText: {
    fontFamily: fontFamily.robotoRegular,
    fontSize: perfectSize(12),
    lineHeight: perfectSize(20),
    marginHorizontal: perfectSize(20),
    color: 'red',
    marginVertical: perfectSize(5),
  },
});

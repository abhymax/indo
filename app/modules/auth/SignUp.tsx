import React, {FC, memo, useCallback, useEffect, useRef, useState} from 'react';
import {Alert, Keyboard, Platform, StyleSheet, Text, View} from 'react-native';
import {colors, fontFamily} from '../../styles';
import IFKA from '../../../assets/images/ifka.svg';
import EMAILICON from '../../../assets/images/emailcon.svg';
import PASSWORDICON from '../../../assets/images/iconPassword.svg';
import EMAILADDRESS from '../../../assets/images/emailAddressIcon.svg';
import CONTACTNUMBER from '../../../assets/images/contactNumberIcon.svg';
import HIDEICON from '../../../assets/images/hideIcon.svg';
import SHOWICON from '../../../assets/images/showIcon.svg';
import FACEBOOK from '../../../assets/images/facebook.svg';
import GOOGLE from '../../../assets/images/google.svg';

import {
  errorToast,
  perfectSize,
  updateStatusBar,
} from '../../core/genericUtils';
import {en} from '../../core/en';
import CustomeTextInput from '../../components/CustomeTextInput';
import CustomAppButton from '../../components/CustomAppButton';
import CustomSocialLogin from '../../components/CustomSocialLogin';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {screenName} from '../../navigation/screenName';
import {useFocusEffect} from '@react-navigation/native';
import {
  googleloginAPI,
  onGoogleLogin,
  onGoogleLogout,
  signupAPI,
} from '../../services/authServices';
import {getAsyncData} from '../../services/asyncServices';
import {constants} from '../../core/constants';
import {Formik} from 'formik';
import {signUpValidationSchema} from '../../core/formikValidationSchema';
import {useSelector} from 'react-redux';
import {RootState, dispatch} from '../../redux';
import {get} from '../../services/requests';
import {setIsLoading} from '../../redux/modules/genericSlice';
import {socialLoginSwitch} from '../../services/detailsServices';

const SignUp: FC = (props: any) => {
  const {navigation} = props;
  const formikRef = useRef<any>(null);
  const initialValues = {
    firstName: '',
    lastName: '',
    email: '',
    contact: '',
    password: '',
    confirmPassword: '',
  };
  const userType = useSelector((state: RootState) => state.profile.userType);
  const [isPasswordVisible, setIsPasswordVisible] = useState(true);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] =
    useState(true);
  const [googleSocialLoginSwitch, setGoogleSocialLoginSwitch] =
    useState<number>();
  const [facebookSocialLoginSwitch, setFacebookSocialLoginSwitch] =
    useState<number>();

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };
  const toggleConfirmPasswordVisibility = () => {
    setIsConfirmPasswordVisible(!isConfirmPasswordVisible);
  };

  useFocusEffect(
    useCallback(() => {
      updateStatusBar(colors.bgcolor, 'dark-content');

      (async () => {
        try {
          const response = await socialLoginSwitch();
          console.log('Response:', response);
          setGoogleSocialLoginSwitch(response?.data?.google_login);
          setFacebookSocialLoginSwitch(response?.data?.facebook_login);
        } catch (error) {
          console.error('Error:', error);
        }
      })();
    }, []),
  );

  const signupHandler = useCallback(
    async (args: any) => {
      // const fcmToken = await getAsyncData(constants.asyncFcmToken);
      // console.log(fcmToken);

      const payload = {
        first_name: args.firstName,
        last_name: args.lastName,
        email: args.email,
        type: userType,
        contact_number: args.contact,
        password: args.password,
        confirm_password: args.confirmPassword,
        // device_token: fcmToken,
        device_type:
          Platform.OS === 'android' ? 1 : Platform.OS === 'ios' ? 2 : 0,
      };

      signupAPI(payload);
    },
    [userType],
  );

  const googleloginHandler = useCallback(async (data: any) => {
    googleloginAPI({
      email: data?.additionalUserInfo?.profile?.email,
      provider_name: 'google',
      first_name: data?.additionalUserInfo?.profile?.given_name,
      last_name: data?.additionalUserInfo?.profile?.family_name,
      provider_id: data?.user?.uid,
      user_type: userType,
      fcm_token: '234d34s6dv45dff',
      device_type:
        Platform.OS === 'android' ? 1 : Platform.OS === 'ios' ? 2 : 0,
    });
  }, []);

  const socialLoginSwitch = useCallback(() => {
    get(constants.endptSocialLoginSwitch)
      .then(async res => {
        // console.log('RES_____', res);
        if (res?.status === constants.apiSuccess) {
          setGoogleSocialLoginSwitch(res?.data?.google_login);
          setFacebookSocialLoginSwitch(res?.data?.facebook_login);
        } else {
          errorToast(res?.message, '', 'top');
        }
        // dispatch(setIsLoading(false));
      })
      .catch(e => {
        console.log('API ERROR', e);
        dispatch(setIsLoading(false));
      });
  }, []);

  useEffect(() => {
    socialLoginSwitch();
  }, [socialLoginSwitch]);

  useFocusEffect(
    useCallback(() => {
      updateStatusBar(colors.bgcolor, 'dark-content');
      socialLoginSwitch();
    }, [socialLoginSwitch]),
  );

  const formikErrorToast = (message: string) => {
    return <Text style={styles.errorText}>{message}</Text>;
  };

  return (
    <View style={{flex: 1, backgroundColor: colors.bgcolor}}>
      <Formik
        innerRef={formikRef}
        initialValues={initialValues}
        validationSchema={signUpValidationSchema}
        onSubmit={signupHandler}>
        {({
          values,
          errors,
          touched,
          handleChange,
          handleBlur,
          handleSubmit,
          setFieldValue,
          resetForm,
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
              <Text style={styles.textChooseYour}>{en.createanAccount}</Text>
            </View>

            <CustomeTextInput
              viewStyles={{marginTop: perfectSize(20)}}
              placeholder={en.firstName}
              Icon={EMAILICON}
              value={values.firstName}
              blurOnSubmit={true}
              onChangeText={handleChange('firstName')}
              onBlur={handleBlur('firstName')}
              // onSubmitEditing={Keyboard.dismiss}
            />
            {touched.firstName &&
              errors.firstName &&
              formikErrorToast(errors.firstName)}
            <CustomeTextInput
              viewStyles={{marginTop: perfectSize(20)}}
              Icon={EMAILICON}
              placeholder={en.lastName}
              value={values.lastName}
              blurOnSubmit={true}
              onChangeText={handleChange('lastName')}
              onBlur={handleBlur('lastName')}
              // onSubmitEditing={Keyboard.dismiss}
            />
            {touched.lastName &&
              errors.lastName &&
              formikErrorToast(errors.lastName)}
            <CustomeTextInput
              viewStyles={{marginTop: perfectSize(20)}}
              Icon={EMAILADDRESS}
              keyboardType="email-address"
              placeholder={en.emailAddress}
              value={values.email}
              blurOnSubmit={true}
              onChangeText={handleChange('email')}
              onBlur={handleBlur('email')}
              // onSubmitEditing={Keyboard.dismiss}
            />
            {touched.email && errors.email && formikErrorToast(errors.email)}
            <CustomeTextInput
              viewStyles={{marginTop: perfectSize(20)}}
              Icon={CONTACTNUMBER}
              keyboardType="number-pad"
              maxLength={12}
              placeholder={en.contactNumber}
              value={values.contact}
              blurOnSubmit={true}
              onChangeText={handleChange('contact')}
              onBlur={handleBlur('contact')}
              // onSubmitEditing={Keyboard.dismiss}
            />
            {touched.contact &&
              errors.contact &&
              formikErrorToast(errors.contact)}
            <CustomeTextInput
              viewStyles={{marginTop: perfectSize(20)}}
              Icon={PASSWORDICON}
              maxLength={20}
              placeholder={en.password}
              secureTextEntry={isPasswordVisible}
              Icon2={isPasswordVisible ? HIDEICON : SHOWICON}
              onPress={() => {
                togglePasswordVisibility();
              }}
              value={values.password}
              blurOnSubmit={true}
              onChangeText={handleChange('password')}
              onBlur={handleBlur('password')}
              // onSubmitEditing={Keyboard.dismiss}
            />
            {touched.password &&
              errors.password &&
              formikErrorToast(errors.password)}
            <CustomeTextInput
              viewStyles={{marginTop: perfectSize(20)}}
              Icon={PASSWORDICON}
              placeholder={en.confirmPassword}
              maxLength={20}
              secureTextEntry={isConfirmPasswordVisible}
              Icon2={isConfirmPasswordVisible ? HIDEICON : SHOWICON}
              onPress={() => {
                toggleConfirmPasswordVisibility();
              }}
              value={values.confirmPassword}
              blurOnSubmit={true}
              onChangeText={handleChange('confirmPassword')}
              onBlur={handleBlur('confirmPassword')}
              // onSubmitEditing={Keyboard.dismiss}
            />
            {touched.confirmPassword &&
              errors.confirmPassword &&
              formikErrorToast(errors.confirmPassword)}

            <CustomAppButton
              onPress={handleSubmit}
              viewstyle={{marginTop: perfectSize(30)}}
              textValue={en.SignUp}
            />

            <View style={styles.orView}>
              <View style={styles.borderView}></View>
              <Text style={styles.textOr}>{en.or}</Text>
              <View style={styles.borderView}></View>
            </View>

            {facebookSocialLoginSwitch === 1 && (
              <CustomSocialLogin
                textValue={en.facebook}
                viewstyle={{marginTop: perfectSize(18)}}
                Icon={FACEBOOK}
                onPress={() => {
                  Alert.alert('Under Devolopment');
                }}
              />
            )}
            {googleSocialLoginSwitch === 1 && (
              <CustomSocialLogin
                textValue={en.google}
                viewstyle={{
                  marginTop: perfectSize(18),
                  backgroundColor: colors.red,
                }}
                Icon={GOOGLE}
                onPress={() => {
                  // Alert.alert('Under development');
                  onGoogleLogin().then((data: any) => {
                    console.log('GOOGLE_DATA=====>', data);

                    console.log(data?.additionalUserInfo?.profile?.email);
                    console.log(data?.additionalUserInfo?.profile?.given_name);
                    console.log(data?.user?.uid);

                    // data?.additionalUserInfo?.profile?.given_name,
                    googleloginHandler(data);
                    onGoogleLogout();
                  });
                }}
              />
            )}

            <Text style={styles.textSignup}>
              {en.alreadyHaveanAccount}

              <Text
                onPress={() => {
                  resetForm();
                  navigation.navigate(screenName.loginScreen);
                }}
                style={{color: colors.yellow}}>
                {en.login}
              </Text>
            </Text>
          </KeyboardAwareScrollView>
        )}
      </Formik>
    </View>
  );
};
export default memo(SignUp);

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
    color: colors.black2,
    textAlign: 'center',
    fontSize: 24,
    lineHeight: perfectSize(32),
    fontFamily: fontFamily.OswaldRegular,
  },

  orView: {
    flexDirection: 'row',
    marginTop: perfectSize(18),
    marginHorizontal: perfectSize(20),
    alignItems: 'center',
  },
  borderView: {
    borderTopWidth: 1,
    borderColor: colors.borderColor,
    flex: 0.5,
  },
  textOr: {
    marginHorizontal: perfectSize(10),
    color: colors.darkgray,
    fontFamily: fontFamily.robotoRegular,
    fontSize: 11,
    lineHeight: perfectSize(16.5),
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
    color: 'red',
    fontFamily: fontFamily.robotoRegular,
    fontSize: perfectSize(12),
    lineHeight: perfectSize(20),
    marginVertical: perfectSize(5),
    marginHorizontal: perfectSize(20),
  },
});

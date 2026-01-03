import React, {FC, memo, useCallback, useEffect, useRef, useState} from 'react';
import {
  Alert,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
  useWindowDimensions,
} from 'react-native';
import {colors, fontFamily} from '../../styles';
import IFKA from '../../../assets/images/ifka.svg';
import EMAILICON from '../../../assets/images/emailcon.svg';
import PASSWORDICON from '../../../assets/images/iconPassword.svg';
import HIDEICON from '../../../assets/images/hideIcon.svg';
import SHOWICON from '../../../assets/images/showIcon.svg';
import FACEBOOK from '../../../assets/images/facebook.svg';
import GOOGLE from '../../../assets/images/google.svg';
import {
  errorToast,
  opacity,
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
import {useSelector} from 'react-redux';
import {RootState, dispatch} from '../../redux';
import {
  googleloginAPI,
  loginAPI,
  onGoogleLogin,
  onGoogleLogout,
} from '../../services/authServices';
import {Formik} from 'formik';
import {loginValidationSchema} from '../../core/formikValidationSchema';
import {GoogleSignin} from '@react-native-google-signin/google-signin';
import auth from '@react-native-firebase/auth';
import {get} from '../../services/requests';
import {constants} from '../../core/constants';
import {setIsLoading} from '../../redux/modules/genericSlice';
import {socialLoginSwitch} from '../../services/detailsServices';

const initialValues = {
  email: '',
  password: '',
};

const Login: FC = (props: any) => {
  const {navigation} = props;
  const formikRef = useRef<any>(null);
  const [isPasswordVisible, setIsPasswordVisible] = useState(true);
  const [googleSocialLoginSwitch, setGoogleSocialLoginSwitch] =
    useState<number>();
  const [facebookSocialLoginSwitch, setFacebookSocialLoginSwitch] =
    useState<number>();

  const userType = useSelector((state: RootState) => state.profile.userType);
  console.log(userType);

  const loginHandler = useCallback(
    async (args: any) => {
      loginAPI({
        email: args.email,
        password: args.password,
        type: userType,
        device_type:
          Platform.OS === 'android' ? 1 : Platform.OS === 'ios' ? 2 : 0,
      });
    },
    [userType],
  );

  const googleloginHandler = useCallback(async (data: any) => {
    console.log('GOOGLE___DATA', data);

    googleloginAPI({
      email: data?.additionalUserInfo?.profile?.email,
      provider_name: 'google',
      first_name: data?.additionalUserInfo?.profile?.given_name,
      last_name: data?.additionalUserInfo?.profile?.family_name,
      provider_id: data?.user?.uid,
      user_type: userType,
      fcm_token: '234d34s6dv45dfff',
      device_type:
        Platform.OS === 'android' ? 1 : Platform.OS === 'ios' ? 2 : 0,
    });
  }, []);

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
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

      // formikRef?.current?.setValues({
      //   email: '123456',
      //   password: 'data.password',
      // });
    }, [socialLoginSwitch]),
  );

  return (
    <View style={{flex: 1, backgroundColor: colors.bgcolor}}>
      <Formik
        innerRef={formikRef}
        initialValues={initialValues}
        validationSchema={loginValidationSchema}
        onSubmit={loginHandler}>
        {({
          values,
          errors,
          touched,
          handleChange,
          handleBlur,
          handleSubmit,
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
              <Text style={styles.textChooseYour}>{en.Welcome}</Text>
              <Text style={styles.textAceesYourAcc}>{en.accYorAcc}</Text>
            </View>

            <CustomeTextInput
              viewStyles={{marginTop: perfectSize(20)}}
              placeholder={en.enterEmail}
              Icon={EMAILICON}
              keyboardType="email-address"
              value={values.email}
              onChangeText={handleChange('email')}
              onBlur={handleBlur('email')}
            />
            {touched.email && errors.email && (
              <Text style={styles.errorText}>{errors.email}</Text>
            )}
            <CustomeTextInput
              viewStyles={{marginTop: perfectSize(20)}}
              Icon={PASSWORDICON}
              placeholder={en.enterPassword}
              value={values.password}
              onChangeText={handleChange('password')}
              onBlur={handleBlur('password')}
              secureTextEntry={isPasswordVisible}
              Icon2={isPasswordVisible ? HIDEICON : SHOWICON}
              onPress={() => {
                togglePasswordVisibility();
              }}
            />
            {touched.password && errors.password && (
              <Text style={styles.errorText}>{errors.password}</Text>
            )}
            <View
              style={{
                marginHorizontal: perfectSize(20),
                flexDirection: 'row-reverse',
              }}>
              <Text
                onPress={() => {
                  resetForm();
                  navigation.navigate(screenName.forgotPassword);
                }}
                style={styles.textForgotPassword}>
                {en.forgotPassword}
              </Text>
            </View>

            <CustomAppButton
              viewstyle={{marginTop: perfectSize(30)}}
              textstyle={{lineHeight: perfectSize(28)}}
              textValue={en.login}
              onPress={
                // navigation.navigate(screenName.drawerNavigator);
                handleSubmit
              }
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
                  // Alert.alert('Under development');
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
                    googleloginHandler(data);
                    onGoogleLogout();
                  });
                }}
              />
            )}

            <Text style={styles.textSignup}>
              {en.donthaveanaccount}

              <Text
                onPress={() => {
                  resetForm();
                  navigation.navigate(screenName.signUpScreen);
                }}
                style={{color: colors.yellow}}>
                {en.signup}
              </Text>
            </Text>

            <Text style={styles.textBackToLogin}>
              {en.backTo}

              <Text
                onPress={() => {
                  navigation.navigate(screenName.userTypeScreen);
                }}
                style={{color: colors.yellow}}>
                {' '}
                {en.userTypeSelection}
              </Text>
            </Text>
          </KeyboardAwareScrollView>
        )}
      </Formik>
    </View>
  );
};

export default memo(Login);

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
  textAceesYourAcc: {
    marginTop: perfectSize(10),
    color: colors.black2,
    textAlign: 'center',
    fontSize: 14,
    lineHeight: perfectSize(20),
    fontFamily: fontFamily.robotoRegular,
    marginBottom: perfectSize(10),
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
    // marginBottom: perfectSize(25),
    textAlign: 'center',
    color: colors.black3,
    fontFamily: fontFamily.robotoRegular,
    fontSize: 14,
    lineHeight: perfectSize(20),
  },
  textBackToLogin: {
    marginTop: perfectSize(10),
    marginBottom: perfectSize(41),
    textAlign: 'center',
    color: colors.black3,
    fontFamily: fontFamily.robotoRegular,
    fontSize: 14,
    lineHeight: perfectSize(20),
  },
  textForgotPassword: {
    color: colors.yellow,
    fontFamily: fontFamily.robotoRegular,
    fontSize: perfectSize(14),
    lineHeight: perfectSize(20),
    marginTop: perfectSize(10),
  },
  errorText: {
    // ...fonts.regular12,
    fontFamily: fontFamily.robotoRegular,
    fontSize: perfectSize(12),
    lineHeight: perfectSize(20),
    marginHorizontal: perfectSize(20),
    color: 'red',
    marginVertical: perfectSize(5),
  },
});

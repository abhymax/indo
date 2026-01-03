import React, {FC, memo, useCallback, useRef, useState} from 'react';
import {
  Alert,
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {colors, fontFamily} from '../../styles';
import IFKA from '../../../assets/images/ifka.svg';
import {
  errorToast,
  opacity,
  perfectSize,
  successToast,
} from '../../core/genericUtils';
import {en} from '../../core/en';
import CustomAppButton from '../../components/CustomAppButton';
import {screenName} from '../../navigation/screenName';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {Formik} from 'formik';
import {useSelector} from 'react-redux';
import {RootState} from '../../redux';
import {resendOTPAPI, verifyOTPAPI} from '../../services/authServices';
import {
  otpValidationSchema,
  signUpValidationSchema,
} from '../../core/formikValidationSchema';
const initialValues = {
  otp1: '',
  otp2: '',
  otp3: '',
  otp4: '',
};
const VerifyOtp: FC = (props: any) => {
  const {navigation, route} = props;
  const email = route?.params?.email;
  const formikRef = useRef<any>(null);
  const userType = useSelector((state: RootState) => state.profile.userType);

  const [otp1, setOtp1] = useState('');
  const [otp2, setOtp2] = useState('');
  const [otp3, setOtp3] = useState('');
  const [otp4, setOtp4] = useState('');
  const [border, setBorder] = useState('');

  const otpInput1Ref = useRef(null);
  const otpInput2Ref = useRef(null);
  const otpInput3Ref = useRef(null);
  const otpInput4Ref = useRef(null);

  const verifyOTPHandler = useCallback(async (args: any) => {
    let finalOTP = args?.otp1 + args?.otp2 + args?.otp3 + args?.otp4;
    const payload = {
      email: email,
      type: userType,
      otp: finalOTP,
    };

    verifyOTPAPI(payload);
  }, []);
  const resendOTPHandler = useCallback(async () => {
    const payload = {
      email: email,
      type: userType,
    };

    resendOTPAPI(payload);
  }, []);

  const formikErrorToast = (message: string) => {
    return <Text style={styles.errorText}>{message}</Text>;
  };
  return (
    <View style={styles.container}>
      <Formik
        innerRef={formikRef}
        initialValues={initialValues}
        validationSchema={otpValidationSchema}
        onSubmit={verifyOTPHandler}>
        {({
          values,
          errors,
          touched,
          handleChange,
          handleBlur,
          handleSubmit,
          setFieldValue,
        }) => (
          <KeyboardAwareScrollView
            showsHorizontalScrollIndicator={false}
            showsVerticalScrollIndicator={false}
            nestedScrollEnabled={true}
            extraScrollHeight={0}
            keyboardShouldPersistTaps="handled"
            enableOnAndroid={false}>
            <IFKA style={styles.imageView} />
            <Text style={styles.textAuthenticationCode}>
              {en.enterAuthenticationCode}
            </Text>

            <Text style={styles.text4DigitCode}>{en.emailText}</Text>
            <Text style={styles.text4DigitCode}>
              {en.email}
              <Text
                style={{
                  fontFamily: fontFamily.robotoBold,
                }}>
                {' '}
                {email}
              </Text>
            </Text>

            <View style={styles.vwOtpBox}>
              <TextInput
                ref={otpInput1Ref}
                style={{
                  ...styles.textInputStyle,
                  borderColor:
                    border === '1'
                      ? colors.yellow
                      : touched.otp1 && errors.otp1
                      ? 'red'
                      : colors.borderColor,
                  borderWidth: border === '1' ? 2 : 1,
                }}
                cursorColor={colors.bgcolor}
                keyboardType="numeric"
                maxLength={1}
                onChangeText={text => {
                  handleChange('otp1')(text);
                  text != '' ? otpInput2Ref?.current?.focus() : null;
                }}
                onFocus={() => {
                  setBorder('1');
                }}
                onBlur={() => {
                  handleBlur('otp1');
                  setBorder('');
                }}
                value={values.otp1}
                blurOnSubmit={false}
                onSubmitEditing={Keyboard.dismiss}
              />

              <TextInput
                ref={otpInput2Ref}
                style={{
                  ...styles.textInputStyle,
                  borderColor:
                    border === '2'
                      ? colors.yellow
                      : touched.otp2 && errors.otp2
                      ? 'red'
                      : colors.borderColor,
                  borderWidth: border === '2' ? 2 : 1,
                }}
                cursorColor={colors.bgcolor}
                keyboardType="numeric"
                maxLength={1}
                onChangeText={text => {
                  handleChange('otp2')(text);
                  text ? otpInput3Ref?.current?.focus() : null; //otp1Ref?.current.focus();
                }}
                onKeyPress={(data: any) => {
                  if (
                    data.nativeEvent.key == 'Backspace' &&
                    values.otp2.length == 0
                  ) {
                    otpInput1Ref?.current?.focus();
                    // setOtp1('');
                    handleChange('otp1')('');
                  }
                }}
                onFocus={() => {
                  setBorder('2');
                }}
                onBlur={() => {
                  handleBlur('otp2');
                  setBorder('');
                }}
                value={values.otp2}
                blurOnSubmit={false}
                onSubmitEditing={Keyboard.dismiss}
              />
              <TextInput
                ref={otpInput3Ref}
                style={{
                  ...styles.textInputStyle,
                  borderColor:
                    border === '3'
                      ? colors.yellow
                      : touched.otp3 && errors.otp3
                      ? 'red'
                      : colors.borderColor,
                  borderWidth: border === '3' ? 2 : 1,
                }}
                cursorColor={colors.bgcolor}
                keyboardType="numeric"
                maxLength={1}
                onChangeText={text => {
                  handleChange('otp3')(text);
                  text ? otpInput4Ref?.current?.focus() : null; //otp2Ref?.current.focus();
                }}
                onKeyPress={(data: any) => {
                  if (
                    data.nativeEvent.key == 'Backspace' &&
                    values.otp3.length == 0
                  ) {
                    otpInput2Ref?.current?.focus();
                    // setOtp2('');
                    handleChange('otp2')('');
                  }
                }}
                onFocus={() => {
                  setBorder('3');
                }}
                onBlur={() => {
                  handleBlur('otp3');
                  setBorder('');
                }}
                value={values.otp3}
                blurOnSubmit={false}
                onSubmitEditing={Keyboard.dismiss}
              />

              <TextInput
                ref={otpInput4Ref}
                style={{
                  ...styles.textInputStyle,
                  borderColor:
                    border === '4'
                      ? colors.yellow
                      : touched.otp4 && errors.otp4
                      ? 'red'
                      : colors.borderColor,
                  borderWidth: border === '4' ? 2 : 1,
                }}
                cursorColor={colors.bgcolor}
                keyboardType="numeric"
                maxLength={1}
                onChangeText={text => {
                  handleChange('otp4')(text);
                }}
                onKeyPress={(data: any) => {
                  if (
                    data.nativeEvent.key == 'Backspace' &&
                    values.otp4.length == 0
                  ) {
                    otpInput3Ref?.current?.focus();
                    // setOtp3('');
                    handleChange('otp3')('');
                  }
                }}
                onFocus={() => {
                  setBorder('4');
                }}
                onBlur={() => {
                  handleBlur('otp4');
                  setBorder('');
                }}
                value={values.otp4}
                blurOnSubmit={false}
                onSubmitEditing={Keyboard.dismiss}
              />
            </View>
            {(touched.otp1 && errors.otp1) ||
            (touched.otp2 && errors.otp2) ||
            (touched.otp3 && errors.otp3) ||
            (touched.otp4 && errors.otp4)
              ? formikErrorToast(
                  errors.otp1 || errors.otp2 || errors.otp3 || errors.otp4,
                )
              : null}

            <CustomAppButton
              viewstyle={{marginTop: perfectSize(80)}}
              textstyle={{lineHeight: perfectSize(28)}}
              textValue={en.continue}
              onPress={handleSubmit}
            />
            <TouchableOpacity
              activeOpacity={opacity}
              onPress={() => {
                setFieldValue('otp1', '');
                setFieldValue('otp2', '');
                setFieldValue('otp3', '');
                setFieldValue('otp4', '');
                otpInput1Ref?.current?.blur();
                otpInput2Ref?.current?.blur();
                otpInput3Ref?.current?.blur();
                otpInput4Ref?.current?.blur();
                resendOTPHandler();
              }}>
              <Text style={styles.textResendCode}>{en.resendCode}</Text>
            </TouchableOpacity>
          </KeyboardAwareScrollView>
        )}
      </Formik>
    </View>
  );
};
export default memo(VerifyOtp);

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgcolor,
  },
  imageView: {
    alignSelf: 'center',
    marginTop: perfectSize(73),
  },
  textAuthenticationCode: {
    marginTop: perfectSize(36),
    color: colors.black2,
    textAlign: 'center',
    fontSize: 24,
    lineHeight: perfectSize(32),
    fontFamily: fontFamily.OswaldRegular,
  },
  text4DigitCode: {
    marginTop: perfectSize(10),
    color: colors.black2,
    textAlign: 'center',
    fontSize: perfectSize(16),
    lineHeight: perfectSize(15),
    fontFamily: fontFamily.robotoRegular,
    marginHorizontal: perfectSize(30),
  },

  textInputStyle: {
    marginTop: perfectSize(48),
    height: perfectSize(48),
    width: perfectSize(48),
    borderWidth: perfectSize(1),
    borderColor: colors.borderColor,
    borderRadius: perfectSize(10),
    fontFamily: fontFamily.robotoRegular,
    fontSize: 16,
    color: colors.black2,
    lineHeight: perfectSize(16),
    textAlign: 'center',
  },
  textResendCode: {
    marginTop: perfectSize(38),
    fontFamily: fontFamily.robotoMedium,
    lineHeight: perfectSize(16),
    color: colors.yellow,
    textAlign: 'center',
    marginBottom: perfectSize(10),
  },
  vwOtpBox: {
    flexDirection: 'row',
    alignSelf: 'center',
    gap: perfectSize(16),
  },
  errorText: {
    color: 'red',
    fontFamily: fontFamily.robotoRegular,
    fontSize: perfectSize(12),
    lineHeight: perfectSize(20),
    marginVertical: perfectSize(5),
    marginHorizontal: perfectSize(20),
    textAlign: 'center',
    marginTop: perfectSize(10),
    // marginLeft: perfectSize(60),
  },
});

import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {FC, memo, useCallback, useEffect, useRef, useState} from 'react';
import {colors, fontFamily} from '../styles';
import {perfectSize, updateStatusBar} from '../core/genericUtils';
import BackArror from '../../assets/images/backArrow.svg';
import CustomeTextInput from '../components/CustomeTextInput';
import PASSWORDICON from '../../assets/images/iconPassword.svg';
import HIDEICON from '../../assets/images/hideIcon.svg';
import SHOWICON from '../../assets/images/showIcon.svg';
import {en} from '../core/en';
import CustomAppButton from '../components/CustomAppButton';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {useFocusEffect} from '@react-navigation/native';
import CustomHeader from '../components/CustomHeader';
import {resetPasswordAPI} from '../services/authServices';
import {Formik} from 'formik';
import {changePasswordValidationSchema} from '../core/formikValidationSchema';

const initialValues = {
  old_password: '',
  new_password: '',
  c_password: '',
};
const ChangePassword: FC = (props: any) => {
  const formikRef = useRef<any>(null);
  const {navigation} = props;

  const [isPasswordVisibleCurrent, setIsPasswordVisibleCurrent] =
    useState(true);
  const [isPasswordVisibleNew, setIsPasswordVisibleNew] = useState(true);
  const [isPasswordVisibleConfirm, setIsPasswordVisibleConfirm] =
    useState(true);

  const currenttogglePasswordVisibility = () => {
    setIsPasswordVisibleCurrent(!isPasswordVisibleCurrent);
  };
  const newtogglePasswordVisibility = () => {
    setIsPasswordVisibleNew(!isPasswordVisibleNew);
  };
  const confirmtogglePasswordVisibility = () => {
    setIsPasswordVisibleConfirm(!isPasswordVisibleConfirm);
  };

  const resetPasswordHandler = useCallback((args: any) => {
    resetPasswordAPI({
      old_password: args.old_password,
      new_password: args.new_password,
      c_password: args.c_password,
    });
  }, []);

  useFocusEffect(
    useCallback(() => {
      updateStatusBar(colors.bgcolor, 'dark-content');
    }, []),
  );

  return (
    <View style={styles.container}>
      <Formik
        innerRef={formikRef}
        initialValues={initialValues}
        validationSchema={changePasswordValidationSchema}
        onSubmit={resetPasswordHandler}>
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
            <SafeAreaView />
            <CustomHeader
              backIcon={<BackArror />}
              name={en.changePassword}
              onPress={() => {
                navigation.goBack();
              }}
            />
            <CustomeTextInput
              viewStyles={{marginTop: perfectSize(32)}}
              Icon={PASSWORDICON}
              placeholder={en.currentPassword}
              value={values.old_password}
              onChangeText={handleChange('old_password')}
              secureTextEntry={isPasswordVisibleCurrent}
              Icon2={isPasswordVisibleCurrent ? HIDEICON : SHOWICON}
              onPress={() => {
                currenttogglePasswordVisibility();
              }}
            />
            {touched.old_password && errors.old_password && (
              <Text style={styles.errorText}>{errors.old_password}</Text>
            )}
            <CustomeTextInput
              viewStyles={{marginTop: perfectSize(18)}}
              Icon={PASSWORDICON}
              placeholder={en.newPassword}
              value={values.new_password}
              onChangeText={handleChange('new_password')}
              secureTextEntry={isPasswordVisibleNew}
              Icon2={isPasswordVisibleNew ? HIDEICON : SHOWICON}
              onPress={() => {
                newtogglePasswordVisibility();
              }}
            />
            {touched.new_password && errors.new_password && (
              <Text style={styles.errorText}>{errors.new_password}</Text>
            )}
            <CustomeTextInput
              viewStyles={{marginTop: perfectSize(18)}}
              Icon={PASSWORDICON}
              placeholder={en.ConfirmPassword}
              value={values.c_password}
              onChangeText={handleChange('c_password')}
              secureTextEntry={isPasswordVisibleConfirm}
              Icon2={isPasswordVisibleConfirm ? HIDEICON : SHOWICON}
              onPress={() => {
                confirmtogglePasswordVisibility();
              }}
            />
            {touched.c_password && errors.c_password && (
              <Text style={styles.errorText}>{errors.c_password}</Text>
            )}
            <CustomAppButton
              viewstyle={{marginTop: perfectSize(26)}}
              textstyle={{lineHeight: perfectSize(28)}}
              textValue={en.save}
              onPress={handleSubmit}
            />
          </KeyboardAwareScrollView>
        )}
      </Formik>
    </View>
  );
};

export default memo(ChangePassword);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgcolor,
  },
  textChangeP: {
    color: colors.black2,
    textAlign: 'center',
    marginLeft: perfectSize(80),
    fontFamily: fontFamily.OswaldRegular,
    fontSize: perfectSize(20),
    lineHeight: perfectSize(28),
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

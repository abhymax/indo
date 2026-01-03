import {constants} from '../core/constants';
import {errorToast, successToast, updateStatusBar} from '../core/genericUtils';
import {navigate} from '../navigation/RootNavigation';
import {screenName} from '../navigation/screenName';
import store, {dispatch} from '../redux';
import {setIsLoading} from '../redux/modules/genericSlice';
import {
  profileReset,
  rememberReset,
  setProfileData,
  userTypeReset,
} from '../redux/modules/profileSlice';
import {colors} from '../styles';
import {removeAsyncData, setAsyncData} from './asyncServices';
import {get, post} from './requests';
import {GoogleSignin} from '@react-native-google-signin/google-signin';
import auth from '@react-native-firebase/auth';

export const loginAPI = (data: any) => {
  dispatch(setIsLoading(true));
  post(constants.endPtLogin, data)
    .then(async res => {
      console.log('api_data', data);
      console.log('api_res', res);

      if (res?.status === constants.apiSuccess) {
        successToast(res.message, '', 'top');
        if (res?.data?.verification_status === 0) {
          navigate(screenName.verifyOtp, {email: data?.email});
        } else if (res?.data?.profileUpdate === 0) {
          dispatch(setProfileData(res.data));
          setAsyncData(constants.userData, res.data);
          // navigate(screenName.editProfile);
        } else {
          dispatch(setProfileData(res.data));
          setAsyncData(constants.userData, res.data);
          updateStatusBar(colors.black2, 'light-content');
        }
      } else {
        errorToast(res?.message, '', 'top');
      }
      dispatch(setIsLoading(false));
    })
    .catch(e => {
      console.log('API ERROR', e);
      dispatch(setIsLoading(false));
    });
};

export const signupAPI = (data: any) => {
  dispatch(setIsLoading(true));
  post(constants.endPtSignup, data)
    .then(async res => {
      console.log(data, 'payload ====');

      console.log(res?.status, '====', res?.message, '====', res?.data);

      if (res?.status === constants.apiSuccess) {
        // dispatch(setProfileData(res.data));
        // setAsyncData(constants.userData, res.data);
        // successToast(res.message, '', 'top');
        navigate(screenName.verifyOtp, {email: data?.email});
      } else {
        errorToast(res?.message, '', 'top');
      }
      dispatch(setIsLoading(false));
    })
    .catch(e => {
      console.log('SIGNUP API ERROR', e);
      dispatch(setIsLoading(false));
    });
};

export const verifyOTPAPI = (data: any) => {
  dispatch(setIsLoading(true));
  post(constants.endPtVerifyOTP, data)
    .then(async res => {
      console.log(data, 'payload ====');

      console.log(res, '====', res?.message, '====', res?.data);

      if (res?.status === constants.apiSuccess) {
        dispatch(setProfileData(res.data));
        setAsyncData(constants.userData, res.data);
        successToast(res.message, '', 'top');
        updateStatusBar(colors.black2, 'light-content');
        // navigate(screenName.editProfile);
      } else {
        errorToast(res?.message, '', 'top');
      }
      dispatch(setIsLoading(false));
    })
    .catch(e => {
      console.log('SIGNUP API ERROR', e);
      dispatch(setIsLoading(false));
    });
};

export const resendOTPAPI = (data: any) => {
  dispatch(setIsLoading(true));
  post(constants.endPtResendOTP, data)
    .then(async res => {
      console.log(data, 'payload ====');

      console.log(res?.status, '====', res?.message, '====', res?.data);

      if (res?.status === constants.apiSuccess) {
        successToast(res.message, '', 'top');
      } else {
        errorToast(res?.message, '', 'top');
      }
      dispatch(setIsLoading(false));
    })
    .catch(e => {
      console.log('SIGNUP API ERROR', e);
      dispatch(setIsLoading(false));
    });
};
export const logoutAPI = () => {
  dispatch(setIsLoading(true));
  post(
    store.getState().profile.userType === 'exhibitor'
      ? constants.endPtExhibitorLogout
      : constants.endPtVisitorLogout,
  )
    .then(async res => {
      console.log(store.getState().profile.userType, 'payload ====');

      console.log(res?.status, '====', res?.message, '====', res?.data);

      if (res?.status === constants.apiSuccess) {
        successToast(res.message, '', 'top');
        await removeAsyncData(constants.userData);
        dispatch(profileReset());
        if (store.getState().profile.remember !== true) {
          dispatch(rememberReset());
          dispatch(userTypeReset());
          await removeAsyncData(constants.userType);
          await removeAsyncData(constants.remember);
        }
      } else {
        errorToast(res?.message, '', 'top');
      }
      dispatch(setIsLoading(false));
    })
    .catch(e => {
      console.log('SIGNUP API ERROR', e);
      dispatch(setIsLoading(false));
    });
};

export const forgotPasswordAPI = (data: any) => {
  dispatch(setIsLoading(true));
  post(constants.endPtForgotPassword, data)
    .then(async res => {
      // console.log(constants.endPtForgotPassword + '======> api_data', data);
      // console.log(constants.endPtForgotPassword + '======> api_res', res);

      if (res?.status === constants.apiSuccess) {
        successToast(res.message, '', 'top');
      } else {
        errorToast(res?.message, '', 'top');
      }
      dispatch(setIsLoading(false));
    })
    .catch(e => {
      console.log('API ERROR', e);
      dispatch(setIsLoading(false));
    });
};

export const resetPasswordAPI = (data: any) => {
  dispatch(setIsLoading(true));
  post(
    store.getState().profile.userType === 'exhibitor'
      ? constants.endPtExhibitorResetPassword
      : constants.endPtVisitorResetPassword,
    data,
  )
    .then(async res => {
      console.log(
        constants.endPtVisitorResetPassword + '======> api_data',
        data,
      );
      console.log(constants.endPtVisitorResetPassword + '======> api_res', res);
      // console.log(store.getState().profile.userType, 'payload ====');
      // console.log(res?.status, '====', res?.message, '====', res?.data);

      if (res?.status === constants.apiSuccess) {
        successToast(res.message, '', 'top');
        navigate(screenName.eventUser);
      } else {
        errorToast(res?.message, '', 'top');
      }
      dispatch(setIsLoading(false));
    })
    .catch(e => {
      // console.log('resetPasswor API ERROR', e);
      dispatch(setIsLoading(false));
    });
};

//update profile api

export const updateProfileAPI = (data: any) => {
  console.log(data, 'daatat======');

  const formData = new FormData();
  const type = store.getState().profile.userType;
  dispatch(setIsLoading(true));
  formData.append('title', data.title);
  formData.append('first_name', data.firstName);
  formData.append('last_name', data.lastName);
  formData.append('company_name', data.company);
  formData.append('mobile_no', data.businessPhone);
  formData.append('country', data.countryOfResidence);
  formData.append('job_title', data.jobTitle);
  formData.append('email', data.email);
  if (type === 'exhibitor') {
    formData.append('designation', data.designation);
    formData.append('sector_id', data.sectorId);
  } else {
    formData.append('nationality', data.nationality);
    formData.append('company_type', data.companyType);
    formData.append('company_industry', data.businessIndustry);
    formData.append('company_department', data.department);
  }
  if (data.profileUrl) {
    formData.append('image', data.profileUrl);
  }
  post(
    type === 'exhibitor'
      ? constants.endPtExhibitorUpdateProfile
      : constants.endPtVisitorUpdateProfile,
    formData,
    constants.formData,
  )
    .then(async res => {
      if (res?.status === constants.apiSuccess) {
        successToast(res.message, '', 'top');
        dispatch(setProfileData(res.data));
        setAsyncData(constants.userData, res.data);
        successToast(res.message, '', 'top');
        updateStatusBar(colors.black2, 'light-content');
      } else {
        errorToast(res?.message, '', 'top');
      }
      dispatch(setIsLoading(false));
    })
    .catch(e => {
      console.log('resetPasswor API ERROR', e);
      dispatch(setIsLoading(false));
    });
};

export const googleloginAPI = (data: any) => {
  dispatch(setIsLoading(true));
  post(constants.endPtGoogleLogin, data)
    .then(async res => {
      console.log('api_data', data);
      console.log('api_res', res);

      if (res?.status === constants.apiSuccess) {
        successToast(res.message, '', 'top');
        dispatch(setProfileData(res.data));
        setAsyncData(constants.userData, res.data);
        updateStatusBar(colors.black2, 'light-content');
      } else {
        console.log('data', res);

        errorToast(res?.message, '', 'top');
      }
      dispatch(setIsLoading(false));
    })
    .catch(e => {
      console.log('API ERROR', e);
      dispatch(setIsLoading(false));
    });
};

/// google login
export const onGoogleLogin = async () => {
  // Check if your device supports Google Play
  await GoogleSignin.hasPlayServices({showPlayServicesUpdateDialog: true});
  // Get the users ID token
  const {idToken, user} = await GoogleSignin.signIn();
  console.log('Google_Data===>', user);

  // Create a Google credential with the token
  const googleCredential = auth.GoogleAuthProvider.credential(idToken);

  // Sign-in the user with the credential
  return auth().signInWithCredential(googleCredential);
};

export const onGoogleLogout = async () => {
  try {
    // Sign out from Firebase authentication
    await auth().signOut();

    // Revoke access and sign out from Google
    await GoogleSignin.revokeAccess();
    await GoogleSignin.signOut();

    console.log('User signed out successfully');

    // Optionally, clear any user data from your app's state or storage
    // Clear user data from Redux store, AsyncStorage, or any other state management system
  } catch (error) {
    console.error('Error signing out:', error);
  }
};

export const googleConfiguration = () => {
  return GoogleSignin.configure({
    webClientId:
      '703799576540-h1r71tf93ic73fg40fqmadf12efjii58.apps.googleusercontent.com',
  });
};

export const fetchEditProfileData = (data: any) => {
  dispatch(setIsLoading(true));
  get(
    data === 'exhibitor'
      ? constants.endPtExhibitorEditProfile
      : constants.endPtVisitorEditProfile,
  )
    .then(async res => {
      console.log(res, 'result======');
    })
    .catch(e => {
      console.log('API ERROR', e);
      dispatch(setIsLoading(false));
    });
  dispatch(setIsLoading(false));
};

export const deleteAccountApi = (data: any) => {
  console.log('DATA+++++>', data);
  console.log('DATA+++++>TYPE', data.type);

  dispatch(setIsLoading(true));
  get(
    data.type === 'exhibitor'
      ? constants.endPtExhibitorDeleteAccount
      : constants.endPtVisitorDeleteAccount,
  )
    .then(async res => {
      if (res?.status === constants.apiSuccess) {
        successToast(res.message, '', 'top');
        await removeAsyncData(constants.userData);
        dispatch(profileReset());
        dispatch(rememberReset());
        dispatch(userTypeReset());
        await removeAsyncData(constants.remember);
        await removeAsyncData(constants.userType);
      } else {
        errorToast(res?.message, '', 'top');
      }
      dispatch(setIsLoading(false));
    })
    .catch(e => {
      console.log('API ERROR', e);
      dispatch(setIsLoading(false));
    });
  dispatch(setIsLoading(false));
};

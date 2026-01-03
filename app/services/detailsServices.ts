import {constants} from '../core/constants';
import {errorToast, successToast} from '../core/genericUtils';
import {dispatch} from '../redux';
import {setIsLoading} from '../redux/modules/genericSlice';
import {get} from './requests';

export const qrcodeImageApi = (data: any) => {
  console.log('DATA____', data);

  return new Promise((resolve, reject) => {
    dispatch(setIsLoading(true));
    get(
      data.userType === 'exhibitor'
        ? constants.endPtExhibitorQrCode
        : constants.endPtVisitorQrCode,
    )
      .then(async res => {
        if (res?.status === constants.apiSuccess) {
          // successToast(res.message, '', 'top');
          console.log('QR_IMAGE_RES', res);
          resolve(res);
        } else {
          errorToast(res?.message, '', 'top');
          resolve(null);
        }
      })
      .catch(e => {
        console.log('API ERROR', e);
        reject(e);
      })
      .finally(() => {
        dispatch(setIsLoading(false));
      });
  });
};

export const scanDetailsApi = (data: any) => {
  console.log('DATA_API?', data.userId);

  const userId = data.userId;

  return new Promise((resolve, reject) => {
    dispatch(setIsLoading(true));
    get(
      data.type === 'exhibitor'
        ? constants.endPtExhibitorScanDetails + userId
        : constants.endPtVisitorScanDetails + userId,
    )
      .then(async res => {
        console.log('resss__', res);
        if (res?.status === constants.apiSuccess) {
          successToast(res.message, '', 'top');
          console.log('scanDetailsApi', res);
          resolve(res.data);
        } else {
          errorToast(res?.message, '', 'top');
          resolve(null);
        }
      })
      .catch(e => {
        console.log('API ERROR', e);
        reject(e);
      })
      .finally(() => {
        dispatch(setIsLoading(false));
      });
  });
};

export const chatListApi = (data: any) => {
  console.log('CHAT_DATA', data);

  return new Promise((resolve, reject) => {
    dispatch(setIsLoading(true));
    get(
      data.userType === 'exhibitor'
        ? constants.endPtExhibitorChatList
        : constants.endPtVisitorChatList,
    )
      .then(async res => {
        console.log('resss__', res);
        if (res?.status === constants.apiSuccess) {
          // successToast(res.message, '', 'top');

          console.log('chatListApi', res);
          resolve(res.data);
        } else {
          errorToast(res?.message, '', 'top');
          resolve(null);
        }
      })
      .catch(e => {
        console.log('API ERROR', e);
        reject(e);
      })
      .finally(() => {
        dispatch(setIsLoading(false));
      });
  });
};

export const socialLoginSwitch = async () => {
  try {
    const res = await get(constants.endptSocialLoginSwitch);
    if (res?.status === constants.apiSuccess) {
    } else {
      // throw new Error(res?.message || 'Unknown error');
      errorToast(res?.message, '', 'top');
    }
    return res;
  } catch (error) {
    console.error('API ERROR', error);
    throw error;
  }
};

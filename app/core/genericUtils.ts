import {useEffect} from 'react';
import {
  Alert,
  Dimensions,
  Platform,
  Share,
  StatusBar,
  StatusBarProps,
  StatusBarStyle,
} from 'react-native';
import {showMessage} from 'react-native-flash-message';
import {PERMISSIONS, openSettings} from 'react-native-permissions';

export const {width, height} = Dimensions.get('screen');

export const errorToast = (
  description?: string,
  msg?: string,
  position?:
    | 'top'
    | 'bottom'
    | 'center'
    | {top?: number; left?: number; bottom?: number; right?: number},
) => {
  showMessage({
    message: msg ? msg : 'Error',
    description: description ? description : 'Oops! something went wrong',
    type: 'danger',
    position: position ?? 'bottom',
    icon: 'auto',
  });
};

export const successToast = (
  description: string,
  msg?: string,
  position?:
    | 'top'
    | 'bottom'
    | 'center'
    | {top?: number; left?: number; bottom?: number; right?: number},
) => {
  showMessage({
    message: msg ? msg : 'Success',
    description: description ? description : '',
    type: 'success',
    position: position ?? 'bottom',
    icon: 'auto',
  });
};
export const infoToast = (
  description: string,
  msg?: string,
  position?:
    | 'top'
    | 'bottom'
    | 'center'
    | {top?: number; left?: number; bottom?: number; right?: number},
) => {
  showMessage({
    message: msg ? msg : 'Information',
    description: description ? description : '',
    type: 'success',
    position: position ?? 'bottom',
    icon: 'auto',
  });
};

// const CURRENT_RESOLUTION = Math.sqrt(height * height + width * width);
const create = (designSize = {width: 414, height: 736}) => {
  if (
    !designSize ||
    !designSize.width ||
    !designSize.height ||
    typeof designSize.width !== 'number' ||
    typeof designSize.height !== 'number'
  ) {
    throw new Error(
      'create function | Invalid design size object! must have width and height fields of type Number.',
    );
  }
  // const DESIGN_RESOLUTION = Math.sqrt(
  //   designSize.height * designSize.height + designSize.width * designSize.width,
  // );
  // const RESOLUTIONS_PROPORTION = CURRENT_RESOLUTION / DESIGN_RESOLUTION;
  return (size: number) => size;
  // return (size: number) => RESOLUTIONS_PROPORTION * size;
};

const designResolution = {
  width: 375,
  height: 812,
}; //this size is the size that your design is made for (screen size)
export const perfectSize = create(designResolution);

const heightMobileUI = 896;
const widthMobileUI = 414;
export const responsiveWidth = (width: any) => {
  return (Dimensions.get('window').width * width) / widthMobileUI;
};

export const responsiveHeight = (height: any) => {
  return (Dimensions.get('window').height * height) / heightMobileUI;
};

export const opacity = 0.6;

export const cameraPermission = Platform.select({
  ios: PERMISSIONS.IOS.CAMERA,
  android: PERMISSIONS.ANDROID.CAMERA,
});
export const galleryPermission = Platform.select({
  ios: PERMISSIONS.IOS.PHOTO_LIBRARY,
  android:
    Platform.Version > 32
      ? PERMISSIONS.ANDROID.READ_MEDIA_IMAGES
      : PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE,
});

export const permissionBlockPopup = (title: string, message?: string) => {
  return Alert.alert(
    title,
    message,
    [
      {
        text: "Don't Allow",
        onPress: () => {},
        style: 'cancel',
      },
      {text: 'allow', onPress: () => openSettings()},
    ],
    {cancelable: false},
  );
};

export const shareContent = async (qrImagePath: string) => {
  try {
    console.log('share_data', qrImagePath);
    const result = await Share.share({
      message: qrImagePath,
    });

    if (result.action === Share.sharedAction) {
      if (result.activityType) {
        // Shared successfully
      } else {
        // Shared dismissed
      }
    } else if (result.action === Share.dismissedAction) {
      // Share dismissed
    }
  } catch (error) {
    console.error('Error sharing:', error.message);
  }
};

export const updateStatusBar = (color: string, content?: StatusBarStyle) => {
  if (Platform.OS === 'android') {
    StatusBar.setBackgroundColor(color);
    if (content) {
      StatusBar.setBarStyle(content);
    }
  }
};

export const prettyPrint = (...data: any) => {
  const replacer = (key: any, value: any) => {
    if (typeof value === 'undefined') {
      return 'undefined';
    }
    if (value == null) {
      return 'null';
    }
    return value;
  };
  console.log(
    JSON.stringify(data, replacer, 2)
      .replaceAll('"null"', 'null')
      .replaceAll('"undefined"', 'undefined'),
  );
};

import {Alert, Platform, StyleSheet} from 'react-native';
import ImagePicker from 'react-native-image-crop-picker';

export const ImagePickerType = {
  CAMERA: 'CAMERA',
  GALLERY: 'GALLERY',
};

const showImagePicker = (type: string) => {
  switch (type) {
    case ImagePickerType.CAMERA:
      return ImagePicker.openCamera({mediaType: 'photo'});
    case ImagePickerType.GALLERY:
      return ImagePicker.openPicker({mediaType: 'photo'});
    default:
      return Promise.reject('Invalid image picker type');
  }
};

const selectImage = (type: string, resolve: any, reject: any) => {
  showImagePicker(type)
    .then((res: any) => {
      // console.log(res, 'res========');
      resolve({
        filename: res.filename,
        url: res.path,
        type: res.mime,
      });
    })
    .catch(reject);
};

const GImagePicker = () => {
  return new Promise((resolve, reject) => {
    Alert.alert(
      'SELECT IMAGE',
      '',
      Platform.select({
        android: [
          {
            text: 'CANCEL',
            onPress: () => {
              reject('cancel selecting image');
            },
            style: 'destructive',
          },
          {
            text: 'CAMERA',
            onPress: () => selectImage(ImagePickerType.CAMERA, resolve, reject),
          },
          {
            text: 'GALLERY',
            onPress: () =>
              selectImage(ImagePickerType.GALLERY, resolve, reject),
          },
        ],
        ios: [
          {
            text: 'CAMERA',
            onPress: () => selectImage(ImagePickerType.CAMERA, resolve, reject),
          },
          {
            text: 'GALLERY',
            onPress: () =>
              selectImage(ImagePickerType.GALLERY, resolve, reject),
          },
          {
            text: 'CANCEL',
            onPress: () => {
              reject('cancel selecting image');
            },
            style: 'destructive',
          },
        ],
      }),
    );
  });
};
// export {GImagePicker};
export default GImagePicker;

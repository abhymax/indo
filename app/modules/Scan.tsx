import {
  Platform,
  StyleSheet,
  SafeAreaView,
  Text,
  TouchableOpacity,
  Vibration,
  View,
} from 'react-native';
import React, {FC, memo, useCallback, useEffect, useRef, useState} from 'react';
import {colors, fontFamily} from '../styles';
import {useDrawerStatus} from '@react-navigation/drawer';
import {useFocusEffect} from '@react-navigation/native';
import {
  cameraPermission,
  opacity,
  perfectSize,
  permissionBlockPopup,
  shareContent,
  updateStatusBar,
} from '../core/genericUtils';
import BackArrow from '../../assets/images/backArrow.svg';
import QrCode from '../../assets/images/qrCode.svg';
import ShareIcon from '../../assets/images/shareIcon.svg';
import {
  Camera,
  CameraApi,
  CameraType,
  Orientation,
} from 'react-native-camera-kit';
import {en} from '../core/en';
import {RequestPermission} from '../core/RequestPermission';
import {CheckPermission} from '../core/CheckPermission';
import {screenName} from '../navigation/screenName';
import CustomHeader from '../components/CustomHeader';
import {useSelector} from 'react-redux';
import {RootState} from '../redux';
import {qrcodeImageApi, scanDetailsApi} from '../services/detailsServices';
import FastImage from 'react-native-fast-image';

const Scan: FC = (props: any) => {
  const {navigation, route} = props;
  const cameraRef = useRef<CameraApi>(null);
  const [cameraType, setCameraType] = useState(CameraType.Back);
  const [barcode, setBarcode] = useState<string>('');
  const [torchMode, setTorchMode] = useState(false);
  const [allowCamera, setAllowCamera] = useState(false);
  const [qrImagePath, setQrImagePath] = useState('');
  const userType = useSelector((state: RootState) => state.profile.userType);

  const isDrawer = useDrawerStatus();
  useFocusEffect(
    useCallback(() => {
      if (Platform.OS === 'android') {
        if (isDrawer === 'closed') {
          updateStatusBar(colors.bgcolor, 'dark-content');
        } else {
          updateStatusBar(colors.white, 'dark-content');
        }
      }
    }, [isDrawer]),
  );

  useFocusEffect(
    useCallback(() => {
      qrImageHandler();
      permissionHandler();
    }, []),
  );

  const qrImageHandler = useCallback(async () => {
    const payload = {
      userType,
    };

    qrcodeImageApi(payload).then(res => {
      if (res) {
        console.log('qr_image_path', res?.data?.qr_image_path);
        setQrImagePath(res?.data?.qr_image_path);
      }
    });
  }, []);

  const qrScanUserDetails = useCallback(async (userId: any) => {
    console.log('USER_ID', userId);

    const payload = {
      type: userType,
      userId,
    };

    scanDetailsApi(payload).then(res => {
      if (res) {
        console.log('scanDetailsApi', res);
        navigation.navigate(screenName.exhibitorDetail, {res});
      }
    });
  }, []);

  const permissionHandler = useCallback(async () => {
    const permissionsArray = [cameraPermission];

    const result = await CheckPermission(permissionsArray);
    switch (result) {
      case 1:
        setAllowCamera(true);
        break;
      case 0:
        const requestResult = await RequestPermission(permissionsArray);
        switch (requestResult) {
          case 1:
            setAllowCamera(true);
            break;
          case -1:
            permissionBlockPopup('Allow permission to upload');
            setAllowCamera(false);
            break;
        }
        break;
      case -1:
        permissionBlockPopup('Allow permission to upload');
        setAllowCamera(false);
        break;
    }
  }, []);

  return (
    <View style={styles.container}>
      <SafeAreaView />
      <CustomHeader
        backIcon={<BackArrow />}
        name={en.scanQr}
        onPress={() => {
          navigation.goBack();
        }}
      />
      {route?.params?.title == 'QR Scan' ? (
        <View style={styles.viewQR}>
          <Text style={styles.textScan}>{en.scanToknowAboutTheExhibitor}</Text>

          <FastImage
            resizeMode="cover"
            style={{
              height: perfectSize(250),
              width: perfectSize(250),
              marginVertical: perfectSize(25),
              alignSelf: 'center',
            }}
            source={{
              uri: qrImagePath,
            }}
          />
          {/* <QrCode style={{alignSelf: 'center'}} /> */}
          <View style={styles.viewUserD}>
            <TouchableOpacity
              activeOpacity={opacity}
              onPress={() => {
                shareContent(qrImagePath);
              }}
              style={{}}>
              <ShareIcon />
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
          }}>
          {allowCamera && (
            <Camera
              ref={cameraRef}
              style={styles.cameraPreview}
              cameraType={cameraType}
              zoomMode="on"
              focusMode="on"
              torchMode={torchMode ? 'on' : 'off'}
              onOrientationChange={(e: any) => {
                switch (e.nativeEvent.orientation) {
                  case Orientation.LANDSCAPE_LEFT:
                    console.log('orientationChange', 'LANDSCAPE_LEFT');
                    break;
                  case Orientation.LANDSCAPE_RIGHT:
                    console.log('orientationChange', 'LANDSCAPE_RIGHT');
                    break;
                  case Orientation.PORTRAIT:
                    console.log('orientationChange', 'PORTRAIT');
                    break;
                  case Orientation.PORTRAIT_UPSIDE_DOWN:
                    console.log('orientationChange', 'PORTRAIT_UPSIDE_DOWN');
                    break;
                  default:
                    console.log('orientationChange', e.nativeEvent);
                    break;
                }
              }}
              // ratioOverlay={ratios[ratioArrayPosition]}
              laserColor="red"
              frameColor="white"
              scanBarcode
              showFrame
              onReadCode={(event: any) => {
                Vibration.vibrate(50);
                setAllowCamera(false);
                setBarcode(event.nativeEvent.codeStringValue);
                console.log('barcode', event.nativeEvent.codeStringValue);
                var userId = event.nativeEvent.codeStringValue;
                qrScanUserDetails(userId);

                // navigation.navigate(screenName.exhibitorDetail);
              }}
            />
          )}
        </View>
      )}
    </View>
  );
};

export default memo(Scan);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgcolor,
  },
  lblScanQR: {
    color: colors.black2,
    fontFamily: fontFamily.OswaldRegular,
    fontSize: perfectSize(20),
    lineHeight: perfectSize(24),
  },
  viewQR: {
    marginTop: perfectSize(39),
    backgroundColor: colors.white,
    marginHorizontal: perfectSize(18),
    borderWidth: perfectSize(1),
    borderRadius: perfectSize(10),
    borderColor: colors.black5,
  },
  textScan: {
    color: colors.red,
    fontFamily: fontFamily.robotoRegular,
    fontSize: perfectSize(14),
    lineHeight: perfectSize(20),
    textAlign: 'center',
    marginTop: perfectSize(14),
  },
  viewUserD: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: perfectSize(29),
  },

  cameraPreview: {
    aspectRatio: 3 / 4,
    width: '100%',
  },
});

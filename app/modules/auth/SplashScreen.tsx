import React, {FC, memo, useCallback, useEffect} from 'react';
import {
  Image,
  Platform,
  StatusBar,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import {fontFamily} from '../../styles/fonts';
import FastImage from 'react-native-fast-image';
import {colors} from '../../styles';
import {updateStatusBar} from '../../core/genericUtils';
import {images} from '../../../assets/images';
const SplashScreen: FC = () => {
  useEffect(() => {
    updateStatusBar(colors.bgcolor, 'dark-content');
  }, []);

  return (
    <View style={{flex: 1, backgroundColor: 'white'}}>
      <FastImage
        style={{
          width: useWindowDimensions().width,
          height: useWindowDimensions().height,
        }}
        resizeMode="stretch"
        source={images.splashImages}
      />
    </View>
  );
};

export default memo(SplashScreen);

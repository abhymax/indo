// import {StyleSheet} from 'react-native';
// import {colors} from './colors';
// import {perfectSize} from '../core';

import {StyleSheet} from 'react-native';
import {perfectSize} from '../core/genericUtils';

export const fontFamily = {
  robotoRegular: 'Roboto-Regular',
  robotoMedium: 'Roboto-Medium',
  robotoMediumItalic: 'Roboto-MediumItalic',
  robotoBlack: 'Roboto-Black',
  robotoBlackItalic: 'Roboto-BlackItalic',
  robotoBold: 'Roboto-Bold',
  robotoBoldItalic: 'Roboto-BoldItalic',
  RobotoItalic: 'Roboto-Italic',
  RobotoLight: 'Roboto-Light',
  OswaldRegular: 'Oswald-Regular',
  interRegular: 'Inter-Regular',
};

export const fonts = StyleSheet.create({
  heading24: {
    fontFamily: fontFamily.RobotoItalic,
    fontSize: 24,
    lineHeight: perfectSize(32),
  },
});

// const headingFont = {
//   fontFamily: fontFamily.primaryBold,
//   color: colors.secondaryBlack,
// };

// const mediumFont = {
//   fontFamily: fontFamily.primaryMedium,
//   color: colors.secondaryBlack,
// };

// const regularFont = {
//   fontFamily: fontFamily.primaryLight,
//   color: colors.secondaryBlack,
// };

// const italicFont = {
//   fontFamily: fontFamily.primaryBookItalic,
//   color: colors.secondaryBlack,
// };

// const lightFont = {
//   fontFamily: fontFamily.primaryLight,
//   color: colors.secondaryBlack,
// };

// const semiBoldItalic = {
//   fontFamily: fontFamily.primaryBoldItalic,
//   color: colors.secondaryBlack,
// };

// const moonTime = {
//   fontFamily: fontFamily.primaryMoonTime,
//   color: colors.secondaryBlack,
// };
// const bookFont = {
//   fontFamily: fontFamily.primaryBook,
//   color: colors.secondaryBlack,
// };

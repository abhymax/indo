import React, {FC, memo} from 'react';
import {Platform, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {fonts, colors, fontFamily} from '../styles';
import {CustomHeaderProps} from '../types/commponents';
import {useNavigation} from '@react-navigation/native';
import RedDot from '../../assets/images/redDot.svg';
import {screenName} from '../navigation/screenName';
import {perfectSize} from '../core/genericUtils';
const CustomHeader: FC<CustomHeaderProps> = props => {
  const {name, nameStyle, backIcon, onPress, containerStyle} = props;
  const navigation = useNavigation();

  return (
    <View style={[styles.container, containerStyle]}>
      {backIcon && (
        <TouchableOpacity onPress={onPress} hitSlop={10}>
          {backIcon}
        </TouchableOpacity>
      )}

      {name && (
        <Text
          style={[
            styles.name,
            {marginRight: backIcon ? perfectSize(22) : perfectSize(0)},
            nameStyle,
          ]}>
          {name}
        </Text>
      )}
    </View>
  );
};

export default memo(CustomHeader);
export const styles = StyleSheet.create({
  container: {
    // flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: perfectSize(18),
    paddingVertical: perfectSize(10),
  },
  name: {
    fontSize: perfectSize(20),
    color: colors.black2,
    fontFamily: fontFamily.OswaldRegular,
    lineHeight: perfectSize(28),
    textAlign: 'center',
    marginRight: perfectSize(22),
    // marginVertical: perfectSize(9),
    flex: 1,
  },
});

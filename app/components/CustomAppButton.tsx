import {colors, fontFamily} from '../styles';
import {opacity, perfectSize} from '../core/genericUtils';
import {Alert, Text, TouchableOpacity} from 'react-native';
import {FC, memo} from 'react';
import {CustomAppButtonType} from '../types/commponents';

const CustomAppButton: FC<CustomAppButtonType> = props => {
  const {onPress, viewstyle, textstyle, textValue} = props;
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={opacity}
      style={{
        backgroundColor: colors.yellow,
        marginHorizontal: perfectSize(20),
        borderRadius: perfectSize(10),
        ...viewstyle,
      }}>
      <Text
        style={{
          textAlign: 'center',
          color: colors.white,
          fontSize: 18,
          lineHeight: perfectSize(28),
          fontFamily: fontFamily.robotoBold,
          marginVertical: perfectSize(14),

          ...textstyle,
        }}>
        {textValue}
      </Text>
    </TouchableOpacity>
  );
};
export default memo(CustomAppButton);

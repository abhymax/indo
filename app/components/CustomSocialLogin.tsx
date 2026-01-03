import {colors, fontFamily} from '../styles';
import {opacity, perfectSize} from '../core/genericUtils';
import {Alert, Text, TouchableOpacity} from 'react-native';
import {FC, memo} from 'react';
import {CustomFacebookButtonType} from '../types/commponents';

const CustomSocialLogin: FC<CustomFacebookButtonType> = props => {
  const {onPress, viewstyle, textstyle, textValue, Icon} = props;
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={opacity}
      style={{
        backgroundColor: colors.blue,
        marginHorizontal: perfectSize(20),
        borderRadius: perfectSize(10),
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        ...viewstyle,
      }}>
      {Icon && <Icon style={{marginRight: perfectSize(10)}} />}

      <Text
        style={{
          textAlign: 'center',
          color: colors.white,
          fontSize: 16,
          lineHeight: perfectSize(24),
          fontFamily: fontFamily.robotoRegular,
          marginVertical: perfectSize(16),
          ...textstyle,
        }}>
        {textValue}
      </Text>
    </TouchableOpacity>
  );
};
export default memo(CustomSocialLogin);

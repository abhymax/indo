import {colors, fontFamily} from '../styles';
import {opacity, perfectSize, responsiveHeight} from '../core/genericUtils';
import {StyleSheet, TextInput, TouchableOpacity, View} from 'react-native';
import {FC, memo, useState} from 'react';
import {CustomeTextInputType} from '../types/commponents';
import EMAILICON from '../../assets/images/emailcon.svg';

const CustomeTextInput: FC<CustomeTextInputType> = props => {
  const {
    placeholder,
    onChangeText,
    onPress,
    value,
    viewStyles,
    Icon,
    Icon2,
    secureTextEntry,
    keyboardType,
    maxLength,
    blurOnSubmit,
    onBlur,
    editable,
  } = props;

  return (
    <View style={[styles.textInputContainer, {...viewStyles}]}>
      {Icon && (
        <Icon
          height={perfectSize(24)}
          width={perfectSize(24)}
          style={{marginLeft: perfectSize(22)}}
        />
      )}
      <TextInput
        placeholder={placeholder}
        placeholderTextColor={colors.black4}
        value={value}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        maxLength={maxLength}
        onChangeText={onChangeText}
        style={styles.textInputStyle}
        blurOnSubmit={blurOnSubmit}
        onBlur={onBlur}
        editable={editable}
      />
      <TouchableOpacity activeOpacity={opacity} onPress={onPress}>
        {Icon2 && (
          <Icon2
            height={perfectSize(24)}
            width={perfectSize(24)}
            style={{marginRight: perfectSize(20)}}
          />
        )}
      </TouchableOpacity>
    </View>
  );
};
export default memo(CustomeTextInput);
export const styles = StyleSheet.create({
  textInputContainer: {
    marginHorizontal: perfectSize(20),
    marginTop: perfectSize(30),
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: perfectSize(10),
    borderWidth: perfectSize(1),
    borderColor: colors.borderColor,
    justifyContent: 'space-between',
    minHeight: perfectSize(56),
  },
  textInputStyle: {
    flex: 1,
    marginLeft: perfectSize(12),
    fontFamily: fontFamily.robotoRegular,
    fontSize: perfectSize(14),
    color: colors.black,
    borderRadius: perfectSize(10),
    height: responsiveHeight(55),
  },
});

import React, {FC, memo, useCallback, useEffect, useState} from 'react';
import {Platform, StyleSheet, View} from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';

import {colors, fontFamily, fonts} from '../styles';
import {FieldDropDownSmallProps} from '../types/commponents';
import DownArrow from '../../assets/images/downArrow.svg';
import {perfectSize} from '../core/genericUtils';

const CustomDropDown: FC<FieldDropDownSmallProps> = props => {
  const {
    leftIcon,
    data,
    listMode,
    searchable,
    style,
    searchPlaceholder,
    onChangeValue,
    defaultValue,
    placeholder,
    value,
    setValue,
    disabled,
    onSelectItem,
  } = props;

  const [open, setOpen] = useState(false);
  // const [value, setValue] = useState('');

  useEffect(() => {
    // setValue(defaultValue);
  }, [defaultValue]);

  const valueHandler = useCallback(
    (val: any) => {
      onChangeValue(val);
    },
    [onChangeValue],
  );

  return (
    <View style={{position: 'relative'}}>
      <View
        style={{
          position: 'absolute',
          left: perfectSize(20),
          top: perfectSize(18),
          zIndex: 10000,
        }}>
        {leftIcon}
      </View>
      <DropDownPicker
        placeholder={placeholder}
        open={open}
        value={value}
        listMode={listMode}
        items={data}
        style={[{minHeight: perfectSize(56), alignItems: 'center'}, style]}
        dropDownContainerStyle={styles.dropDownContainerStyle}
        disabled={disabled}
        setOpen={setOpen}
        setValue={setValue}
        searchable={searchable}
        searchPlaceholder={searchPlaceholder}
        searchTextInputStyle={styles.searchTextInputStyle}
        onChangeValue={valueHandler}
        onSelectItem={onSelectItem}
        placeholderStyle={styles.placelabel}
        labelStyle={styles.text}
        scrollViewProps={{
          nestedScrollEnabled: true,
          showsVerticalScrollIndicator: false,
        }}
        showTickIcon={true}
        listItemLabelStyle={{...styles.text, marginLeft: 0}}
        selectedItemContainerStyle={{
          backgroundColor: colors.lightGray,
          height: undefined,
        }}
        listItemContainerStyle={{height: undefined}}
        selectedItemLabelStyle={styles.selectedItemStyle}
        dropDownDirection="BOTTOM"
        searchContainerStyle={{borderColor: colors.borderColor}}
        ArrowDownIconComponent={({style: astyle}) => (
          <View style={styles.downArrow}>
            <DownArrow />
          </View>
        )}
        ArrowUpIconComponent={() => (
          <View style={styles.upArrow}>
            <DownArrow />
          </View>
        )}
      />
    </View>
  );
};
export default memo(CustomDropDown);
const styles = StyleSheet.create({
  dropDownContainerStyle: {
    borderColor: colors.borderColor,
    position: 'relative',
    top: 0,
  },
  placelabel: {
    fontSize: perfectSize(14),
    fontFamily: fontFamily.robotoRegular,
    lineHeight: perfectSize(20),
    marginLeft: Platform.OS === 'ios' ? perfectSize(46) : perfectSize(54),
    color: colors.black4,
    marginVertical: perfectSize(8),
  },
  text: {
    fontSize: perfectSize(14),
    lineHeight: perfectSize(20),
    fontFamily: fontFamily.robotoRegular,
    marginLeft: Platform.OS === 'ios' ? perfectSize(46) : perfectSize(54),
    color: colors.black,
    paddingVertical: perfectSize(8),
  },
  selectedItemStyle: {
    fontSize: perfectSize(14),
    lineHeight: perfectSize(20),
    fontFamily: fontFamily.robotoRegular,
    color: colors.black,
  },
  searchTextInputStyle: {
    borderWidth: 0,
    fontSize: perfectSize(14),
    fontFamily: fontFamily.robotoRegular,
    color: colors.black,
  },
  downArrow: {
    alignItems: 'center',
  },
  upArrow: {
    alignItems: 'center',
    transform: [{rotate: '180deg'}],
  },
});

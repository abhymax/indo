import {ReactNode} from 'react';
import {ImageStyle, StyleProp, TextStyle, ViewStyle} from 'react-native';

export type CustomAppButtonType = {
  viewstyle?: ViewStyle;
  textstyle?: TextStyle;
  textValue: string;
  onPress: () => void;
};
export type CustomFacebookButtonType = {
  viewstyle?: ViewStyle;
  textstyle?: TextStyle;
  textValue: string;
  Icon?: any;
  onPress: () => void;
};
export type CustomeTextInputType = {
  placeholder: string;
  viewStyles?: ViewStyle;
  Icon?: any;
  Icon2?: any;
  keyboardType?: 'number-pad' | 'numeric' | 'email-address';
  maxLength?: number;
  onPress?: () => void;
  secureTextEntry?: boolean;
  editable?: boolean;

  placeholderTextColor?: any;
  value?: string;
  onChangeText?: (text: string) => void;
  blurOnSubmit?: any;
  onBlur?: (even: any) => void;
};

export type CustomCardType = {
  viewstyle?: ViewStyle;
  titleValue: string;
  locationValue: string;
  dateValue: string;
  participantsValue: string;
  Icon1?: any;
  Icon2?: any;
  Icon3?: any;
  onPress?: () => void;
};

export type FieldDropDownSmallProps = {
  label?: string;
  data?: Array<Object> | any;
  listMode?: 'SCROLLVIEW' | 'MODAL' | 'FLATLIST';
  searchable?: boolean;
  style?: ViewStyle;
  searchPlaceholder?: string;
  onChangeValue: (value: any) => void | undefined;
  defaultValue?: any;
  placeholder: string;
  setValue: (value: any) => void | undefined;
  value: any;
  onSelectItem?: (item: any) => void;
  disabled?: boolean;
  leftIcon: any;
};

export type ExhibitionMediaItemProps = {
  title: string;
  isVisible: boolean;
  data: Array<Object> | any;
  titleStyle?: TextStyle;
  style?: ViewStyle;
  onPress?: () => void;
  onMediaPress?: (item?: any) => void;
};

export type CustomHeaderProps = {
  backIcon?: ReactNode;
  backIconStyle?: StyleProp<ImageStyle>;
  name?: string;
  nameStyle?: StyleProp<TextStyle>;
  containerStyle?: StyleProp<ViewStyle>;
  onPress?: () => void;
};

export type LoaderProps = {};

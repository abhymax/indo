import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {FC, memo} from 'react';
import {opacity, perfectSize} from '../core/genericUtils';
import {ExhibitionMediaItemProps} from '../types/commponents';
import {colors, fontFamily} from '../styles';
import ExhibitorRightArrow from '../../assets/images/exhibitorRightArrow.svg';
import DownloadIcon from '../../assets/images/downloadIcon.svg';
import DownYellowArrow from '../../assets/images/downYellowArrow.svg';
import ProductCatalogueIcon from '../../assets/images/productCatalogueIcon.svg';
import FastImage from 'react-native-fast-image';

const ExhibitionMediaItem: FC<ExhibitionMediaItemProps> = props => {
  const {data, isVisible, title, onMediaPress, onPress, style, titleStyle} =
    props;
  return (
    <View
      style={{
        backgroundColor: isVisible ? `${colors.yellow2}12` : undefined,
      }}>
      <TouchableOpacity
        style={{
          ...styles.btnTitle,
          backgroundColor: isVisible ? undefined : `${colors.yellow2}12`,
        }}
        activeOpacity={opacity}
        onPress={onPress}>
        <Text
          style={{
            ...styles.lblTitle,
            fontFamily: isVisible
              ? fontFamily.robotoMedium
              : fontFamily.robotoRegular,
            ...titleStyle,
          }}>
          {title}
        </Text>
        {isVisible ? <DownYellowArrow /> : <ExhibitorRightArrow />}
      </TouchableOpacity>
      {isVisible && (
        <View style={styles.vwMedia}>
          {data?.map((Item: any, index: any) => {
            return (
              <TouchableOpacity
                key={index}
                activeOpacity={opacity}
                onPress={() => {
                  onMediaPress(Item);
                }}>
                {/* <ProductCatalogueIcon
                  height={perfectSize(50)}
                  width={perfectSize(50)}
                /> */}
                <FastImage
                  source={Item?.mediaImage}
                  style={{
                    height: perfectSize(50),
                    width: perfectSize(50),
                    borderRadius: perfectSize(10),
                  }}
                />

                <DownloadIcon style={styles.imgDownload} />
              </TouchableOpacity>
            );
          })}
        </View>
      )}
    </View>
  );
};

export default memo(ExhibitionMediaItem);

const styles = StyleSheet.create({
  btnTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: `${colors.yellow2}12`,
    paddingHorizontal: perfectSize(10),
    paddingVertical: perfectSize(7),
    borderRadius: perfectSize(10),
  },
  lblTitle: {
    color: colors.black2,
    fontFamily: fontFamily.robotoRegular,
    fontSize: perfectSize(12),
    lineHeight: perfectSize(16),
  },
  imgDownload: {
    marginTop: perfectSize(-13),
    zIndex: 1,
    alignSelf: 'flex-end',
    marginRight: perfectSize(4),
  },
  vwMedia: {
    borderTopWidth: perfectSize(1),
    borderColor: colors.black5,
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: perfectSize(10),
    gap: perfectSize(13),
    paddingTop: perfectSize(8),
    paddingBottom: perfectSize(9),
  },
});

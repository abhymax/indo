import {colors, fontFamily} from '../styles';
import {opacity, perfectSize} from '../core/genericUtils';
import {Alert, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {FC, memo, useEffect, useState} from 'react';
import {CustomAppButtonType, CustomCardType} from '../types/commponents';
import CalenderIcon from '../../assets/images/calenderIcon.svg';
import LocationIcon from '../../assets/images/locationIcon.svg';
import Image1 from '../../assets/images/image1.svg';
import Image2 from '../../assets/images/image2.svg';
import Image3 from '../../assets/images/image3.svg';
import ShareIcon from '../../assets/images/shareIcon.svg';

const CustomCard: FC<CustomCardType> = props => {
  const {
    viewstyle,
    titleValue,
    dateValue,
    locationValue,
    participantsValue,
    Icon1,
    Icon2,
    Icon3,
    onPress,
  } = props;

  useEffect(() => {}, []);
  return (
    <View style={styles.cardView}>
      <Text style={styles.titleText}>{titleValue}</Text>
      <View style={{marginLeft: perfectSize(20)}}>
        <View style={styles.locationView}>
          <LocationIcon />
          <Text style={styles.locationText}>{locationValue}</Text>
        </View>

        <View style={styles.locationView}>
          <CalenderIcon />
          <Text style={styles.locationText}>{dateValue}</Text>
        </View>

        <View style={styles.imageView}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            {Icon1 && <Icon1 />}
            {Icon2 && <Icon2 style={{marginLeft: perfectSize(-13)}} />}
            {Icon3 && <Icon3 style={{marginLeft: perfectSize(-13)}} />}

            {/* <Image2 style={{marginLeft: perfectSize(-13)}} />
            <Image3 style={{marginLeft: perfectSize(-13)}} /> */}
            <Text style={styles.participantsText}> {participantsValue}</Text>
          </View>

          <TouchableOpacity onPress={onPress} activeOpacity={opacity}>
            <ShareIcon style={{marginRight: perfectSize(16)}} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};
export default memo(CustomCard);

const styles = StyleSheet.create({
  locationView: {
    flexDirection: 'row',
    marginTop: perfectSize(6),
  },
  cardView: {
    backgroundColor: colors.white,
    borderRadius: perfectSize(14),
    marginHorizontal: perfectSize(21),
    marginTop: perfectSize(-47),
    marginBottom: perfectSize(10),
    elevation: 5,
    shadowOffset: {
      height: 0,
      width: perfectSize(3),
    },
    shadowOpacity: 0.05,
    shadowColor: colors.black,
    shadowRadius: perfectSize(5),
  },
  titleText: {
    marginTop: perfectSize(13),
    marginLeft: perfectSize(20),
    color: colors.black,
    fontFamily: fontFamily.OswaldRegular,
    fontSize: perfectSize(20),
    lineHeight: perfectSize(28),
  },
  locationText: {
    fontFamily: fontFamily.robotoRegular,
    fontSize: perfectSize(12),
    lineHeight: perfectSize(14),
    color: colors.black,
    marginLeft: perfectSize(8),
  },

  imageView: {
    marginTop: perfectSize(16),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: perfectSize(13),
  },
  participantsText: {
    color: colors.yellow,
    fontSize: perfectSize(12),
    lineHeight: perfectSize(14),
    fontFamily: fontFamily.robotoRegular,
    marginLeft: perfectSize(8),
  },
});

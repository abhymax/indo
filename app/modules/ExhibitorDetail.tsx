import {
  Alert,
  FlatList,
  Modal,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {FC, memo, useEffect, useState} from 'react';
import {colors, fontFamily} from '../styles';
import {opacity, perfectSize} from '../core/genericUtils';
import BackArrow from '../../assets/images/backArrow.svg';
import DummyProfileIcon from '../../assets/images/dummyProfileIcon.svg';
import ContactPersonName from '../../assets/images/contactPersonName.svg';
import EmailAddressBlackIcon from '../../assets/images/emailAddressBlackIcon.svg';
import AddressIcon from '../../assets/images/addressIcon.svg';
import ContactNumberBlackIcon from '../../assets/images/contactNumberBlackIcon.svg';
import {en} from '../core/en';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import ExhibitionMediaItem from '../components/ExhibitionMediaItem';
import FastImage from 'react-native-fast-image';
import CustomHeader from '../components/CustomHeader';
import {images} from '../../assets/images';
import {useSelector} from 'react-redux';
import {RootState} from '../redux';
const ExhibitorDetail: FC = (props: any) => {
  const userType = useSelector((state: RootState) => state.profile.userType);
  const {navigation} = props;
  const [showModal, setShowModal] = useState(false);
  const [modalData, setModalData] = useState();

  useEffect(() => {
    console.log('USER_DETAILS_', props?.route?.params?.res);

    const res = props?.route?.params?.res;
    console.log('egfgegew', userType);

    if (userType === 'exhibitor') {
      setUserDetails({
        name: `${res.visitor.first_name} ${res.visitor.last_name}`,
        email: res.visitor.email,
        phone: res.visitor.mobile_no,
        address: res.visitor.country,
      });
    } else {
      setExhibitionDetail(prevState => ({
        ...prevState,
        conatactPersonInfo: {
          name: `${res.exhibitor.first_name} ${res.exhibitor.last_name}`,
          email: res.exhibitor.email,
          phone: res.exhibitor.mobile_no,
          profile: images.dummyProfile,
        },
      }));
    }
  }, []);

  const [userDetails, setUserDetails] = useState({
    name: 'John Robert',
    email: 'john@gmail.com',
    phone: '7676767676',
    address: 'Ahmedabad',
  });
  const [exhibitionDetails, setExhibitionDetail] = useState({
    title: 'Shiv Creation',
    description:
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    conatactPersonInfo: {
      name: 'Ganesh Puri',
      email: 'ganeshpuri@gmail.com',
      phone: '56565656565',
      profile: images.dummyProfile,
    },
    organizationInfo: {
      address: 'Shiv Creation , IT Sector , Ahmedabad',
    },
    exhibitorMedia: [
      {
        title: 'Product Catalogue',
        isVisible: true,
        data: [
          {
            mediaImage: images.catalougeImage,
          },
          {
            mediaImage: images.ifkaBgImage,
          },
        ],
      },
      {
        title: 'Brochures',
        isVisible: false,
        data: [
          {
            mediaImage: images.catalougeImage,
          },
          {
            mediaImage: images.ifkaBgImage,
          },
          {
            mediaImage: images.catalougeImage,
          },
          {
            mediaImage: images.ifkaBgImage,
          },
        ],
      },
      {
        title: 'Corporate Profile',
        isVisible: false,
        data: [
          {
            mediaImage: images.catalougeImage,
          },
          {
            mediaImage: images.ifkaBgImage,
          },
          {
            mediaImage: images.catalougeImage,
          },
          {
            mediaImage: images.ifkaBgImage,
          },
          {
            mediaImage: images.catalougeImage,
          },
        ],
      },
      {
        title: 'Media',
        isVisible: false,
        data: [
          {
            mediaImage: images.catalougeImage,
          },
          {
            mediaImage: images.ifkaBgImage,
          },
          {
            mediaImage: images.catalougeImage,
          },
          {
            mediaImage: images.ifkaBgImage,
          },
          {
            mediaImage: images.catalougeImage,
          },
          {
            mediaImage: images.ifkaBgImage,
          },
        ],
      },
    ],
  });

  const exhibitorDetailView = () => {
    return (
      <View>
        <View style={styles.vwTitle}>
          <Text style={styles.lblExhibitorDetail}>
            {exhibitionDetails.title}
          </Text>
          <Text style={styles.lblDescription}>
            {exhibitionDetails.description}
          </Text>
        </View>

        <View style={styles.vwExhibitionDetails}>
          <Text style={styles.lblContactPersonInfo}>
            {en.contactPersonInfo}
          </Text>

          <View style={styles.vwContactPerson}>
            {exhibitionDetails?.conatactPersonInfo?.profile ? (
              <FastImage
                source={exhibitionDetails?.conatactPersonInfo?.profile}
                style={styles.imgExhibitorProfile}
              />
            ) : (
              <DummyProfileIcon
                height={perfectSize(56)}
                width={perfectSize(56)}
              />
            )}
            <View
              style={{
                flex: 1,
              }}>
              <View style={styles.vwContactPersonName}>
                <ContactPersonName />
                <Text style={styles.lblContactPersonName}>
                  {exhibitionDetails?.conatactPersonInfo?.name}
                </Text>
              </View>
              <View
                style={{
                  ...styles.vwContactPersonName,
                  marginTop: perfectSize(3),
                }}>
                <EmailAddressBlackIcon
                  style={{
                    marginRight: perfectSize(2),
                    marginTop: perfectSize(3),
                  }}
                />
                <Text style={styles.lblDescription}>
                  {exhibitionDetails?.conatactPersonInfo?.email}
                </Text>
              </View>
              <View
                style={{
                  ...styles.vwContactPersonName,
                  marginTop: perfectSize(6),
                }}>
                <ContactNumberBlackIcon
                  style={{
                    marginRight: perfectSize(2),
                  }}
                />
                <Text style={styles.lblDescription}>
                  {exhibitionDetails?.conatactPersonInfo?.phone}
                </Text>
              </View>
            </View>
          </View>

          <Text style={styles.lblContactPersonInfo}>{en.organizationInfo}</Text>
          <Text
            style={{
              ...styles.lblContactPersonName,
              marginTop: perfectSize(7),
            }}>
            {exhibitionDetails?.organizationInfo?.address}
          </Text>
          <View style={styles.vwLine} />
          <Text style={styles.lblContactPersonInfo}>{en.exhibitorMedia}</Text>
          <FlatList
            contentContainerStyle={{
              gap: perfectSize(12),
              marginTop: perfectSize(14),
            }}
            showsVerticalScrollIndicator={false}
            data={exhibitionDetails?.exhibitorMedia}
            renderItem={({item, index}) => (
              <ExhibitionMediaItem
                onPress={() => {
                  setExhibitionDetail(prevState => {
                    const updatedMedia = prevState.exhibitorMedia.map(
                      (item, i) => ({
                        ...item,
                        isVisible: i === index ? !item.isVisible : false, // Only toggle clicked item, hide others
                      }),
                    );
                    return {...prevState, exhibitorMedia: updatedMedia};
                  });
                }}
                data={item.data}
                isVisible={item?.isVisible}
                title={item?.title}
                onMediaPress={(data: any) => {
                  setModalData(data);
                  setShowModal(true);
                }}
              />
            )}
          />
        </View>

        <Modal visible={showModal} transparent={true}>
          <TouchableOpacity
            style={styles.vwModalBackground}
            activeOpacity={1}
            onPress={() => {
              setShowModal(false);
            }}>
            {modalData && (
              <TouchableOpacity activeOpacity={1} style={styles.vwMedia}>
                <FastImage
                  source={modalData?.mediaImage}
                  // source={{
                  //   uri: item.series_thumb,
                  //   priority: FastImage.priority.high,
                  // }}
                  style={styles.imgMedia}
                />
                <View style={styles.vwDownload}>
                  <TouchableOpacity
                    style={styles.btnDownload}
                    activeOpacity={opacity}
                    onPress={() => {
                      Alert.alert('Under development');
                    }}>
                    <Text style={styles.lblDownload}>{en.download}</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    activeOpacity={opacity}
                    style={{
                      ...styles.btnDownload,
                      backgroundColor: colors.black4,
                    }}
                    onPress={() => {
                      setShowModal(false);
                    }}>
                    <Text style={{...styles.lblDownload, color: colors.white}}>
                      {en.cancel}
                    </Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            )}
          </TouchableOpacity>
        </Modal>
      </View>
    );
  };

  const userDetailView = () => {
    return (
      <View style={styles.vwUserDetail}>
        <FastImage source={images.dummyProfile} style={styles.imgUserProfile} />
        <View style={styles.vwUserInfo}>
          <Text
            style={{
              ...styles.lblContactPersonInfo,
              lineHeight: perfectSize(16),
            }}
            numberOfLines={1}>
            {en.userInfo}
          </Text>
          <Text
            style={{...styles.lblContactPersonName, flex: undefined}}
            numberOfLines={1}>
            {userDetails?.name}
          </Text>
          <View style={styles.vwUserEmail}>
            <EmailAddressBlackIcon
              style={{
                marginTop: perfectSize(5),
              }}
            />
            <Text style={styles.lblDescription} numberOfLines={1}>
              {userDetails?.email}
            </Text>
          </View>
          <View style={styles.vwUserEmail}>
            <ContactNumberBlackIcon
              style={{
                marginTop: perfectSize(3),
              }}
            />
            <Text style={styles.lblDescription} numberOfLines={1}>
              {userDetails?.phone}
            </Text>
          </View>
          <View style={styles.vwUserEmail}>
            <AddressIcon
              style={{
                marginTop: perfectSize(3),
              }}
            />
            <Text style={styles.lblDescription} numberOfLines={2}>
              {userDetails?.address}
            </Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <SafeAreaView />
      <CustomHeader
        backIcon={<BackArrow />}
        name={userType === 'exhibitor' ? en.userDetails : en.exhibitorDetail}
        onPress={() => {
          navigation.goBack();
          // setUserType(!userType);
        }}
      />
      <KeyboardAwareScrollView
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled={true}
        extraScrollHeight={0}
        keyboardShouldPersistTaps="handled"
        enableOnAndroid={false}>
        {userType === 'exhibitor' ? userDetailView() : exhibitorDetailView()}
      </KeyboardAwareScrollView>
    </View>
  );
};

export default memo(ExhibitorDetail);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgcolor,
  },
  lblExhibitorDetail: {
    color: colors.black2,
    fontFamily: fontFamily.OswaldRegular,
    fontSize: perfectSize(20),
    lineHeight: perfectSize(28),
  },
  vwTitle: {
    marginTop: perfectSize(26),
    marginHorizontal: perfectSize(20),
    backgroundColor: colors.white,
    borderRadius: perfectSize(10),
    paddingHorizontal: perfectSize(18),
    paddingTop: perfectSize(13),
    paddingBottom: perfectSize(18),
    rowGap: perfectSize(6),
  },
  lblDescription: {
    color: colors.black2,
    fontFamily: fontFamily.robotoRegular,
    fontSize: perfectSize(12),
    lineHeight: perfectSize(16),
    flex: 1,
  },
  vwExhibitionDetails: {
    backgroundColor: colors.white,
    borderRadius: perfectSize(10),
    marginHorizontal: perfectSize(20),
    padding: perfectSize(18),
    marginTop: perfectSize(19),
    marginBottom: perfectSize(25),
  },
  lblContactPersonInfo: {
    fontFamily: fontFamily.robotoMedium,
    fontSize: perfectSize(14),
    lineHeight: perfectSize(20),
    color: colors.black2,
  },
  vwContactPerson: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    columnGap: perfectSize(15),
    marginTop: perfectSize(14),
    borderBottomWidth: perfectSize(1),
    borderColor: colors.black5,
    paddingBottom: perfectSize(13),
    marginBottom: perfectSize(16),
  },
  vwContactPersonName: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: perfectSize(3),
  },
  lblContactPersonName: {
    fontFamily: fontFamily.robotoRegular,
    fontSize: perfectSize(14),
    lineHeight: perfectSize(20),
    color: colors.black2,
    flex: 1,
  },
  vwLine: {
    height: perfectSize(1),
    backgroundColor: colors.black5,
    marginVertical: perfectSize(16),
  },
  btnDownload: {
    height: perfectSize(32),
    width: perfectSize(116),
    borderRadius: perfectSize(6),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.yellow,
  },
  vwDownload: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: perfectSize(20),
    justifyContent: 'space-between',
    marginTop: perfectSize(12),
    marginBottom: perfectSize(17),
  },
  lblDownload: {
    color: colors.black2,
    fontFamily: fontFamily.robotoMedium,
    fontSize: perfectSize(12),
    lineHeight: perfectSize(16),
  },
  vwModalBackground: {
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imgMedia: {
    width: perfectSize(317),
    height: perfectSize(382),
    borderWidth: perfectSize(3),
    borderRadius: perfectSize(10),
    borderColor: colors.yellow,
  },
  vwMedia: {
    backgroundColor: colors.white,
    borderRadius: perfectSize(10),
    marginTop: StatusBar.currentHeight,
  },
  imgExhibitorProfile: {
    height: perfectSize(56),
    width: perfectSize(56),
    borderRadius: perfectSize(6),
  },

  vwUserDetail: {
    backgroundColor: colors.white,
    borderRadius: perfectSize(10),
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: perfectSize(18),
    marginTop: perfectSize(26),
    columnGap: perfectSize(12),
  },
  imgUserProfile: {
    height: perfectSize(160),
    width: perfectSize(160),
    borderRadius: perfectSize(10),
  },
  vwUserEmail: {
    flexDirection: 'row',
    columnGap: perfectSize(5),
  },
  vwUserInfo: {
    rowGap: perfectSize(4),
    flex: 1,
    marginRight: perfectSize(10),
    paddingVertical: perfectSize(10),
  },
});

import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
  SafeAreaView,
  ScrollView,
  FlatList,
  LogBox,
} from 'react-native';
import React, {FC, memo, useCallback, useEffect, useState} from 'react';
import {colors, fontFamily} from '../styles';
import {useFocusEffect} from '@react-navigation/native';
import DrawerIcon from '../../assets/images/drawerIcon.svg';
import RightIcon from '../../assets/images/rightIcon.svg';
import Image1 from '../../assets/images/image1.svg';
import Image2 from '../../assets/images/image2.svg';
import Image3 from '../../assets/images/image3.svg';
import {
  errorToast,
  opacity,
  perfectSize,
  responsiveWidth,
  shareContent,
  successToast,
  updateStatusBar,
} from '../core/genericUtils';
import FastImage from 'react-native-fast-image';
import CustomCard from '../components/CustomCard';
import {useDrawerStatus} from '@react-navigation/drawer';
import {en} from '../core/en';
import {images} from '../../assets/images';
import {useSelector} from 'react-redux';
import {RootState, dispatch} from '../redux';
import {setIsLoading} from '../redux/modules/genericSlice';
import {get} from '../services/requests';
import {constants} from '../core/constants';
import moment from 'moment';
LogBox.ignoreAllLogs(); //Ignore all log notifications

const EventUser: FC = (props: any) => {
  const {navigation} = props;
  const width = useWindowDimensions().width;
  const userType = useSelector((state: RootState) => state.profile.userType);
  const profileData = useSelector(
    (state: RootState) => state.profile.profileData,
  );

  const [visitorData, setVisitorData] = useState<any>({
    title: 'Biggest 2024 Digital Conference',
    location: 'Gelora Bung Karno Stadium, Jakarta',
    date: 'November 15 2023',
    participants: '50K+ Participants',
    about:
      "The biggest digital conference of 2024, bringing together the brightest minds and most innovative companies to explore the cutting edge of technology and its impact on the world. It is more than just a conference; it's an experience. We offer a variety of workshops, networking events, and social activities to help you make the most of your time.",

    arrHighlights: [
      {
        highlightstitle:
          'Discover what awaits you and book your slot for an enriching experience.',
      },
      {
        highlightstitle:
          'Join the community of passionate individuals – book your slot and connect with like-minded people!',
      },
      {
        highlightstitle:
          'Embrace the power of choice – select the most enticing slot and unlock your potential.',
      },
    ],
  });

  const [exhibitorData, setExhibitorData] = useState<Array<any>>([
    {
      title: 'Total visitors to the Exhibition',
      count: '1,000',
      color: colors.yellow,
    },

    {
      title: 'Total Documents Uploaded',
      count: '480',
      color: colors.red2,
    },
    {
      title: 'Total visitors Visited Stall',
      count: '80',
      color: colors.green,
    },
  ]);
  const isDrawer = useDrawerStatus();
  useFocusEffect(
    useCallback(() => {
      if (Platform.OS === 'android') {
        if (isDrawer === 'closed') {
          updateStatusBar(colors.black2, 'light-content');
        } else {
          updateStatusBar(colors.white, 'dark-content');
        }
      }
    }, [isDrawer]),
  );

  useFocusEffect(
    useCallback(() => {
      handleHomeAPI();
    }, []),
  );
  // useEffect(() => {
  //   handleHomeAPI();
  // }, []);

  const handleHomeAPI = () => {
    dispatch(setIsLoading(true));
    get(
      userType === 'exhibitor'
        ? constants.endPtExhibitorDashboard
        : constants.endPtVisitorHome,
    )
      .then(async res => {
        if (res?.status === constants.apiSuccess) {
          // successToast(res.message, '', 'top');

          if (userType === 'exhibitor') {
            const data = res.data;
            const updatedExhibitorData = exhibitorData.map(item => {
              switch (item.title) {
                case 'Total visitors to the Exhibition':
                  return {...item, count: data.visitors.toString()};
                case 'Total Documents Uploaded':
                  return {...item, count: data.documentUpload.toString()};
                case 'Total visitors Visited Stall':
                  return {
                    ...item,
                    count: data.visitor_visited_stall.toString(),
                  };
                default:
                  return item;
              }
            });
            setExhibitorData(updatedExhibitorData);
          } else {
            let updateData = res?.data?.event_detail?.[0];

            let newDiscription = updateAboutHTMLContent(
              updateData?.description,
            );

            let newHighlight = updateHighlightHTMLContent(
              updateData?.highlights,
            );
            updateData = {
              ...updateData,
              highlights: newHighlight,
              description: newDiscription,
            };

            setVisitorData(updateData);
          }
        } else {
          errorToast(res?.message, '', 'top');
        }
        dispatch(setIsLoading(false));
      })
      .catch(e => {
        console.log('API ERROR', e);
        dispatch(setIsLoading(false));
      });
  };

  // Function to parse HTML content and extract text data
  const updateHighlightHTMLContent = (htmlContent: any) => {
    const regex = /<li>(.*?)<\/li>/g;
    const data = [];
    let match;

    while ((match = regex.exec(htmlContent)) !== null) {
      data.push({text: match[1]});
    }

    return data;
  };

  const updateAboutHTMLContent = (htmlString: any) => {
    return htmlString.replace(/<[^>]+>/g, '');
  };

  // end

  const visitorView = () => {
    return (
      <View style={{flex: 1}}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={{paddingHorizontal: perfectSize(20)}}>
          <View
            style={{
              marginTop: perfectSize(-70),
              height: perfectSize(220),
            }}>
            <FastImage
              // resizeMode="contain"
              style={{
                height: perfectSize(220),
                width: useWindowDimensions().width,
                left: -perfectSize(20),
                position: 'absolute',
              }}
              source={images.ifkaBgImage}
            />
          </View>
          <CustomCard
            titleValue={visitorData?.name}
            locationValue={visitorData?.place}
            dateValue={moment(visitorData?.start_date).format('MMMM DD YYYY')}
            participantsValue={
              visitorData?.verified_visitors_count + ' Participants'
            }
            Icon1={Image1}
            Icon2={Image2}
            Icon3={Image3}
            onPress={() => {
              shareContent(visitorData?.name);
            }}
          />
          <Text style={styles.aboutEventText}>{en.aboutEvent}</Text>
          <Text style={styles.aboutEventDetails}>
            {visitorData?.description}
          </Text>
          <Text style={styles.aboutEventText}>{en.highlights}</Text>
          <View style={{marginBottom: perfectSize(40)}}>
            {visitorData?.highlights?.map((item: any, index: any) => (
              <View key={index} style={styles.viewArrHiglight}>
                <RightIcon style={{marginTop: perfectSize(7)}} />

                <Text
                  style={{
                    ...styles.textHiglightdetails,
                    marginBottom:
                      index === visitorData?.arrHighlights?.length - 1
                        ? perfectSize(40)
                        : 0,
                  }}>
                  {item.text}
                </Text>
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
    );
  };

  const exhibitorView = () => {
    return (
      <View>
        <FastImage
          // resizeMode="contain"
          style={{
            marginTop: perfectSize(-70),
            height: perfectSize(220),
          }}
          source={images.ifkaBgImage}
        />
        <FlatList
          data={exhibitorData}
          // numColumns={2}
          horizontal={false}
          contentContainerStyle={styles.flatlistContainerStyle}
          renderItem={({item, index}) => {
            return (
              <View
                style={{
                  ...styles.exhibitorMainView,
                  backgroundColor: item.color,
                  width: (width - perfectSize(55)) / 2,
                }}>
                <Text numberOfLines={1} style={styles.textCount}>
                  {item.count}
                </Text>
                <Text numberOfLines={2} style={styles.textTitle}>
                  {item.title}
                </Text>
              </View>
            );
          }}
        />
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={{backgroundColor: colors.black2, zIndex: 1}}>
        <SafeAreaView />
        <TouchableOpacity
          onPress={() => {
            navigation.openDrawer();
          }}>
          <DrawerIcon
            style={{
              marginTop: perfectSize(12),
              marginBottom: perfectSize(21),
              marginLeft: perfectSize(18),
            }}
          />
        </TouchableOpacity>
      </View>

      {userType === 'exhibitor'
        ? // --Exhibitor Flow--
          exhibitorView()
        : // --Visitor Flow--
          visitorView()}
    </View>
  );
};

export default memo(EventUser);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgcolor,
  },
  aboutEventText: {
    color: colors.black2,
    marginTop: perfectSize(20),
    // marginLeft: perfectSize(18),
    fontFamily: fontFamily.robotoBold,
    fontSize: perfectSize(16),
    lineHeight: perfectSize(24),
  },
  aboutEventDetails: {
    // marginHorizontal: 18,
    color: colors.black2,
    marginTop: perfectSize(4),
    fontFamily: fontFamily.robotoRegular,
    fontSize: perfectSize(14),
    lineHeight: perfectSize(20),
    textAlign: 'justify',
  },
  textHighlights: {
    fontFamily: fontFamily.robotoRegular,
    color: colors.black2,
    fontSize: perfectSize(14),
    lineHeight: perfectSize(20),
    // marginLeft: perfectSize(12),
  },
  textHiglightdetails: {
    fontFamily: fontFamily.robotoRegular,
    color: colors.black2,
    fontSize: perfectSize(14),
    lineHeight: perfectSize(20),
    marginLeft: perfectSize(12),
    maxWidth: responsiveWidth(340),
    textAlign: 'justify',
  },

  flatlistContainerStyle: {
    columnGap: perfectSize(19),
    flexWrap: 'wrap',
    flexDirection: 'row',
    marginHorizontal: perfectSize(18),
  },
  viewArrHiglight: {
    marginTop: perfectSize(10),
    // marginHorizontal: perfectSize(20),
    flexDirection: 'row',
  },
  exhibitorMainView: {
    marginTop: perfectSize(15),
    borderRadius: perfectSize(10),
    // height: perfectSize(93),
    // width: perfectSize(160),
    paddingVertical: perfectSize(7),

    alignItems: 'center',
  },
  textCount: {
    marginHorizontal: perfectSize(13),
    // marginTop: perfectSize(7),
    fontFamily: fontFamily.OswaldRegular,
    fontSize: perfectSize(24),
    lineHeight: perfectSize(32),
    color: colors.white,
  },
  textTitle: {
    marginHorizontal: perfectSize(13),
    marginTop: perfectSize(8),
    color: colors.white,
    fontFamily: fontFamily.robotoBold,
    fontSize: perfectSize(14),
    lineHeight: perfectSize(20),
    textAlign: 'center',
  },
});

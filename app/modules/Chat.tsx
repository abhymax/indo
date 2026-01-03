import {
  FlatList,
  RefreshControl,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {FC, memo, useCallback, useState} from 'react';
import {colors, fontFamily} from '../styles';
import {useFocusEffect} from '@react-navigation/native';
import {opacity, perfectSize, updateStatusBar} from '../core/genericUtils';
import CustomHeader from '../components/CustomHeader';
import BackArrow from '../../assets/images/backArrow.svg';
import {screenName} from '../navigation/screenName';
import {en} from '../core/en';
import FastImage from 'react-native-fast-image';
import ChatSendIcon from '../../assets/images/chatSendIcon.svg';
import {images} from '../../assets/images';
import {useSelector} from 'react-redux';
import {RootState} from '../redux';
import {chatListApi} from '../services/detailsServices';
const Chat: FC = (props: any) => {
  const userType = useSelector((state: RootState) => state.profile.userType);

  const {navigation} = props;
  const [refreshing, setRefreshing] = useState(false);
  const [chatList, setChatList] = useState();

  useFocusEffect(
    useCallback(() => {
      updateStatusBar(colors.bgcolor, 'dark-content');
      chatListDetails();
    }, []),
  );

  const chatListDetails = useCallback(async () => {
    const payload = {
      userType,
    };

    chatListApi(payload).then(res => {
      if (res) {
        console.log('Chat_ress', res);
        setChatList(res?.conversations);
      }
    });
  }, []);
  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const renderChatItem = ({item, index}: any) => {
    const convertTime = (timeString: any) => {
      const date = new Date(timeString);
      const options = {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      };
      return date.toLocaleTimeString('en-US', options);
    };

    const formattedTime = convertTime(item.created_at);

    return (
      <View
        style={{
          marginTop: index === 0 ? perfectSize(24) : 0,
        }}>
        <TouchableOpacity
          style={styles.btnChat}
          activeOpacity={opacity}
          onPress={() => {
            navigation.navigate(screenName.chatting, {item: item});
          }}>
          <FastImage
            style={styles.imgProfile}
            source={{uri: item?.profile_picture}}
          />
          <View style={styles.vwName}>
            <View style={{flex: 1}}>
              <Text style={styles.lblName} numberOfLines={1}>
                {item?.first_name + ' ' + item?.last_name}
              </Text>
              <Text style={styles.lblLastMessage} numberOfLines={1}>
                {item?.message}
              </Text>
            </View>

            <View style={styles.vwMessageTime}>
              <Text style={styles.lblLastMessageTime}>{formattedTime}</Text>
              {<ChatSendIcon />}
              {/* {item?.isSender && <ChatSendIcon />} */}
            </View>
          </View>
        </TouchableOpacity>
        <View style={styles.vwLine} />
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <SafeAreaView />
      <CustomHeader
        backIcon={<BackArrow />}
        name={en.message}
        onPress={() => {
          navigation.goBack();
        }}
      />

      <View style={styles.vwList}>
        <FlatList
          data={chatList}
          showsVerticalScrollIndicator={false}
          renderItem={renderChatItem}
          bounces={true}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      </View>
    </View>
  );
};

export default memo(Chat);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgcolor,
  },
  btnChat: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: perfectSize(20),
    marginBottom: perfectSize(16),
    columnGap: perfectSize(20),
  },
  imgProfile: {
    height: perfectSize(59),
    width: perfectSize(59),
    borderRadius: perfectSize(59),
  },
  vwLine: {
    height: perfectSize(1),
    backgroundColor: colors.borderColor2,
    marginBottom: perfectSize(16),
    marginHorizontal: perfectSize(20),
  },
  lblName: {
    color: colors.black,
    fontFamily: fontFamily.robotoMedium,
    fontSize: perfectSize(16),
    lineHeight: perfectSize(20),
    flex: 1,
  },
  lblLastMessage: {
    color: colors.lastMessageTime,
    fontFamily: fontFamily.robotoRegular,
    fontSize: perfectSize(14),
    lineHeight: perfectSize(20),
    flex: 1,
  },
  lblLastMessageTime: {
    color: colors.lastMessageTime,
    fontFamily: fontFamily.robotoRegular,
    fontSize: perfectSize(12),
    lineHeight: perfectSize(16),
    textAlign: 'right',
  },
  vwName: {
    flexDirection: 'row',
    flex: 1,
  },
  vwMessageTime: {
    alignItems: 'flex-end',
    rowGap: perfectSize(6),
  },
  vwList: {
    flex: 1,
    marginTop: perfectSize(21),
    backgroundColor: colors.white,
  },
});

let chatList = [
  {
    name: 'Ganesh Puri',
    profile: images.chatProfile1,
    lastMessage: 'okay sure!!',
    messageTime: '12:25 PM',
    isSender: true,
  },
  {
    name: 'Ayesha Tanwar',
    profile: images.chatProfile2,
    lastMessage: 'okay sure!!',
    messageTime: '12:25 PM',
    isSender: false,
  },
  {
    name: 'Kaushik',
    profile: images.chatProfile3,
    lastMessage: 'okay sure!!',
    messageTime: '12:25 PM',
    isSender: false,
  },
  {
    name: 'Pranav Ray',
    profile: images.chatProfile1,
    lastMessage: 'okay sure!!',
    messageTime: '12:25 PM',
    isSender: true,
  },
  {
    name: 'Akshay',
    profile: images.chatProfile2,
    lastMessage: 'okay sure!!',
    messageTime: '12:25 PM',
    isSender: true,
  },
  {
    name: 'Sunny',
    profile: images.chatProfile3,
    lastMessage: 'okay sure!!',
    messageTime: '12:25 PM',
    isSender: false,
  },
  {
    name: 'Akshay',
    profile: images.chatProfile2,
    lastMessage: 'okay sure!!',
    messageTime: '12:25 PM',
    isSender: true,
  },
  {
    name: 'Sunny',
    profile: images.chatProfile3,
    lastMessage: 'okay sure!!',
    messageTime: '12:25 PM',
    isSender: false,
  },
  {
    name: 'Akshay',
    profile: images.chatProfile2,
    lastMessage: 'okay sure!!',
    messageTime: '12:25 PM',
    isSender: true,
  },
  {
    name: 'Sunny',
    profile: images.chatProfile3,
    lastMessage: 'okay sure!!',
    messageTime: '12:25 PM',
    isSender: false,
  },
];

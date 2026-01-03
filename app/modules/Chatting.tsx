import {
  FlatList,
  Keyboard,
  SafeAreaView,
  SectionList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import React, {FC, memo, useCallback, useEffect, useRef, useState} from 'react';
import {useFocusEffect} from '@react-navigation/native';
import {
  opacity,
  perfectSize,
  responsiveHeight,
  updateStatusBar,
} from '../core/genericUtils';
import {colors, fontFamily} from '../styles';
import BackWhiteArrow from '../../assets/images/backWhiteArrow.svg';
import SendIcon from '../../assets/images/sendIcon.svg';
import FastImage from 'react-native-fast-image';
import {en} from '../core/en';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {Socket, io} from 'socket.io-client';
import {useSelector} from 'react-redux';
import {RootState} from '../redux';

const Chatting: FC = (props: any) => {
  const userType = useSelector((state: RootState) => state.profile.userType);
  const profileData = useSelector(
    (state: RootState) => state.profile.profileData,
  );
  const {navigation, route} = props;
  const user = route?.params?.item;
  const [message, setMessage] = useState<string>('');
  const listRef = useRef(null);
  const [chatList, setChatList] = useState(chatListData);
  const [socket, setSocket] = useState<any>(null);
  const [receivedMessage, setReceivedMessage] = useState<string>('');
  useFocusEffect(
    useCallback(() => {
      updateStatusBar(colors.black2, 'light-content');
    }, []),
  );

  // useEffect(() => {
  //   console.log('Conversations_item_navigation', props?.route?.params?.item);

  //   const socket = io('https://socket-ifka.testyourapp.online');
  //   console.log('SOCKETTTT', socket);

  //   socket.on('connect', () => {
  //     console.log('Connected to socket');
  //   });

  //   socket.on('message', message => {
  //     console.log('Received message:', message);
  //   });

  //   return () => {
  //     socket.disconnect();
  //   };
  // }, []);

  useEffect(() => {
    console.log('Conversations_item_navigation', user);
    // console.log('profileData', profileData);
    const newSocket = io('https://socket-ifka.testyourapp.online'); // Replace with your socket server URL
    setSocket(newSocket);

    if (newSocket) {
      newSocket.emit('authenticate', {
        token: profileData.api_token,
        userId: profileData.user_id,
      });
    }

    newSocket.on('message', (message: string) => {
      setReceivedMessage(message);
    });

    return () => {
      if (newSocket) {
        newSocket.disconnect();
      }
    };
  }, []);

  const sendMessage = () => {
    console.log('iuuifeuhefwuh', userType, user.conversations_id);
    console.log('MESSAGE', message);

    if (socket) {
      // Send message with provided parameters
      socket.emit('sendMessage', {
        type: userType,
        conversation_id: user.conversations_id,
        message: 'Hello from client',
      });
      console.log(socket.emit('sendMessage', {}));
    }
  };

  //   for section List

  //   const renderDay = ({section}: any) => {
  //     return (
  //       <View style={{...styles.vwDay, marginBottom: perfectSize(24)}}>
  //         <Text style={styles.lblDay}>{section.title}</Text>
  //       </View>
  //     );
  //   };
  //   const renderMessage = ({item, index}: any) => {
  //     return (
  //       <View
  //         style={{
  //           ...styles.vwMessage,
  //           alignSelf: item?.isSender ? 'flex-end' : 'flex-start',
  //         }}>
  //         <View
  //           style={
  //             item?.isSender ? styles.vwSenderMessage : styles.vwReceiverMessage
  //           }>
  //           <Text style={styles.lblMessage}>{item?.message}</Text>
  //         </View>
  //         <Text style={styles.lblMessageTime}>{item?.messageTime}</Text>
  //       </View>
  //     );
  //   };

  // for flatlist

  const renderMessage = ({item, index}: any) => {
    return (
      <View>
        {index === 0 ? (
          <View style={{...styles.vwDay, marginBottom: perfectSize(24)}}>
            <Text style={styles.lblDay}>{'Today'}</Text>
          </View>
        ) : null}
        <View
          style={{
            ...styles.vwMessage,
            alignSelf: item?.isSender ? 'flex-end' : 'flex-start',
          }}>
          <View
            style={
              item?.isSender ? styles.vwSenderMessage : styles.vwReceiverMessage
            }>
            <Text style={styles.lblMessage}>{item?.message}</Text>
          </View>
          <Text style={styles.lblMessageTime}>{item?.messageTime}</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <SafeAreaView />
      <TouchableWithoutFeedback
        onPress={() => {
          Keyboard.dismiss();
        }}>
        <View style={styles.vwHeader}>
          <TouchableOpacity
            activeOpacity={opacity}
            hitSlop={perfectSize(10)}
            onPress={() => {
              navigation.goBack();
            }}>
            <BackWhiteArrow />
          </TouchableOpacity>

          <View style={styles.vwProfileName}>
            <View
              style={{
                alignItems: 'flex-end',
              }}>
              {user?.profile_picture ? (
                <FastImage
                  source={{uri: user?.profile_picture}}
                  style={styles.imgProfile}
                />
              ) : (
                <View style={styles.vwProfile}>
                  <Text style={styles.lblProfile}>{user?.name?.[0]}</Text>
                </View>
              )}
              <View style={styles.vwActive} />
            </View>
            <View style={{flex: 1}}>
              <Text style={styles.lblName}>
                {user?.first_name + ' ' + user?.last_name}
              </Text>
              <Text style={styles.lblActiveNow}>{en.activeNow}</Text>
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
      <View style={styles.vwWhite}>
        <KeyboardAwareScrollView
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          nestedScrollEnabled={true}
          extraScrollHeight={0}
          keyboardShouldPersistTaps="handled"
          enableOnAndroid={false}>
          <View style={styles.vwList}>
            {/* <SectionList
              ref={listRef}
              showsVerticalScrollIndicator={false}
              renderSectionHeader={renderDay}
              renderItem={renderMessage}
              sections={chatList}
            /> */}

            <FlatList
              ref={listRef}
              data={chatList}
              showsVerticalScrollIndicator={false}
              renderItem={renderMessage}
              //   onContentSizeChange={() => {
              //     if (listRef?.current) {
              //       listRef?.current?.scrollToIndex({
              //         index: chatList.length - 1,
              //         animated: true,
              //       });
              //     }
              //   }}
            />
          </View>
        </KeyboardAwareScrollView>

        <View style={styles.vwWriteMessage}>
          <View style={styles.txtMessage}>
            <TextInput
              placeholder={en.writeYourMessage}
              placeholderTextColor={colors.black3}
              value={message}
              onChangeText={text => {
                setMessage(text);
              }}
              style={styles.txtMessage2}
              textAlignVertical="top"
              multiline
            />
          </View>
          <TouchableOpacity
            activeOpacity={opacity}
            style={styles.btnSend}
            onPress={() => {
              //   Keyboard.dismiss();
              sendMessage(message);
              setMessage('');
              let newMessage = {
                message: message,
                messageTime: '09:25 AM',
                isSender: true,
              };

              //   setChatList(pre => {
              //     const updateData = pre;
              //     updateData[updateData.length - 1].data.push(newMessage);
              //     return [...updateData];
              //   });

              setChatList(pre => {
                const updateData = pre;
                updateData.push(newMessage);
                return [...updateData];
              });

              //   listRef?.current?.scrollToEnd();
            }}>
            <SendIcon />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default memo(Chatting);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.black2,
  },
  vwHeader: {
    flexDirection: 'row',
    paddingHorizontal: perfectSize(18),
    alignItems: 'center',
    columnGap: perfectSize(13),
    marginTop: perfectSize(13),
  },
  imgProfile: {
    height: perfectSize(44),
    width: perfectSize(44),
    borderRadius: perfectSize(44),
  },
  vwProfileName: {
    flexDirection: 'row',
    columnGap: perfectSize(10),
    alignItems: 'center',
  },
  vwProfile: {
    height: perfectSize(44),
    width: perfectSize(44),
    borderRadius: perfectSize(44),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.yellow3,
  },
  lblProfile: {
    color: colors.black,
    fontFamily: fontFamily.OswaldRegular,
    fontSize: perfectSize(24),
    lineHeight: perfectSize(32),
  },
  vwActive: {
    height: perfectSize(8),
    width: perfectSize(8),
    borderRadius: perfectSize(8),
    backgroundColor: colors.green2,
    marginTop: perfectSize(-12),
    marginRight: perfectSize(2),
    zIndex: 1,
  },
  lblName: {
    color: colors.white,
    fontFamily: fontFamily.robotoRegular,
    fontSize: perfectSize(16),
    lineHeight: perfectSize(24),
  },
  lblActiveNow: {
    color: colors.black4,
    fontFamily: fontFamily.robotoRegular,
    fontSize: perfectSize(12),
    lineHeight: perfectSize(12),
  },
  vwWhite: {
    flex: 1,
    backgroundColor: colors.white,
    marginTop: perfectSize(16),
  },
  vwList: {
    flex: 1,
    marginTop: perfectSize(18),
  },
  btnSend: {
    height: perfectSize(40),
    width: perfectSize(40),
    borderRadius: perfectSize(40),
    backgroundColor: colors.black5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  txtMessage: {
    flex: 1,
    backgroundColor: colors.black5,
    borderRadius: perfectSize(12),
    minHeight: perfectSize(40),
    justifyContent: 'center',
    paddingHorizontal: perfectSize(18),
  },
  txtMessage2: {
    color: colors.black,
    fontFamily: fontFamily.robotoRegular,
    fontSize: perfectSize(12),
    backgroundColor: colors.black5,
    borderRadius: perfectSize(12),
    maxHeight: perfectSize(80),
  },
  vwWriteMessage: {
    borderTopWidth: perfectSize(1),
    borderColor: colors.borderColor3,
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: perfectSize(23),
    paddingBottom: perfectSize(27),
    paddingHorizontal: perfectSize(18),
    columnGap: perfectSize(14),
  },
  vwDay: {
    paddingHorizontal: perfectSize(9),
    paddingVertical: perfectSize(3),
    borderRadius: perfectSize(6),
    backgroundColor: colors.black5,
    alignSelf: 'center',
  },
  lblDay: {
    color: colors.black6,
    fontFamily: fontFamily.robotoRegular,
    fontSize: perfectSize(12),
    lineHeight: perfectSize(16),
  },
  vwMessage: {
    alignItems: 'flex-end',
    marginHorizontal: perfectSize(18),
    marginBottom: perfectSize(24),
    rowGap: perfectSize(4),
  },
  vwSenderMessage: {
    backgroundColor: colors.yellow,
    paddingHorizontal: perfectSize(12),
    borderTopLeftRadius: perfectSize(10),
    borderTopRightRadius: perfectSize(10),
    borderBottomLeftRadius: perfectSize(10),
    paddingVertical: perfectSize(10),
    maxWidth: '80%',
  },
  vwReceiverMessage: {
    backgroundColor: colors.green,
    paddingHorizontal: perfectSize(12),
    borderTopRightRadius: perfectSize(10),
    borderBottomLeftRadius: perfectSize(10),
    borderBottomRightRadius: perfectSize(10),
    paddingVertical: perfectSize(10),
    maxWidth: '80%',
  },
  lblMessage: {
    color: colors.white,
    fontFamily: fontFamily.robotoMedium,
    fontSize: perfectSize(12),
    lineHeight: perfectSize(16),
    // flex: 1,
  },
  lblMessageTime: {
    color: colors.black3,
    fontFamily: fontFamily.robotoRegular,
    fontSize: perfectSize(9),
    lineHeight: perfectSize(16),
  },
});

let sectionchatList = [
  {
    title: 'Yesterday',
    data: [
      {
        message: 'Hello! Ganesh Puri',
        messageTime: '09:25 AM',
        isSender: true,
      },
      {
        message: 'Hello ! Robert How are you?',
        messageTime: '09:25 AM',
        isSender: false,
      },
      {
        message: 'You did your job well!',
        messageTime: '09:25 AM',
        isSender: true,
      },
    ],
  },
  {
    title: 'Today',
    data: [
      {
        message: 'Hello! Ganesh Puri',
        messageTime: '09:25 AM',
        isSender: true,
      },
      {
        message: 'Hello ! Robert How are you?',
        messageTime: '09:25 AM',
        isSender: false,
      },
      {
        message: 'Hello ! Robert How are you?',
        messageTime: '09:25 AM',
        isSender: false,
      },
    ],
  },
];

let chatListData = [
  {
    message: 'Hello! Ganesh Puri',
    messageTime: '09:25 AM',
    isSender: true,
  },
  {
    message: 'Hello ! Robert How are you?',
    messageTime: '09:25 AM',
    isSender: false,
  },
  {
    message: 'You did your job well!',
    messageTime: '09:25 AM',
    isSender: true,
  },
];

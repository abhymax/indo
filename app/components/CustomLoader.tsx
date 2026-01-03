import React, {FC} from 'react';
import {View, Modal, ActivityIndicator, Text, StyleSheet} from 'react-native';
import {LoaderProps} from '../types/commponents';
import {colors} from '../styles';
import {useSelector} from 'react-redux';
import {RootState} from '../redux';
import {perfectSize} from '../core/genericUtils';

const CustomLoader: FC<LoaderProps> = props => {
  // const {visible, message} = props;
  const isLoading = useSelector((state: RootState) => state.generic.isLoading);
  return (
    <Modal transparent={true} animationType="fade" visible={isLoading}>
      <View style={styles.modalBackground}>
        <View style={styles.activityIndicatorWrapper}>
          <ActivityIndicator animating={isLoading} color="#fff" size="large" />
          {/* {message && <Text style={styles.loadingText}>{message}</Text>} */}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  activityIndicatorWrapper: {
    backgroundColor: colors.yellow,
    padding: perfectSize(20),
    borderRadius: perfectSize(10),
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  loadingText: {
    color: '#fff',
    marginTop: perfectSize(10),
  },
});

export default CustomLoader;

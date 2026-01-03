import 'react-native-gesture-handler';
import {AppRegistry, LogBox, ScrollView, StyleSheet} from 'react-native';
import App from './app/index';
import {name as appName} from './app.json';
import {Provider} from 'react-redux';
import store from './app/redux';
import {GestureHandlerRootView} from 'react-native-gesture-handler';

ScrollView.defaultProps = {
  ...ScrollView.defaultProps,
  bounces: false,
  showsHorizontalScrollIndicator: false,
  showsVerticalScrollIndicator: false,
  keyboardDismissMode: 'on-drag',
  keyboardShouldPersistTaps: 'always',
};

LogBox.ignoreAllLogs(true);
console.error = () => {};
console.warn = () => {};

const MainApp = () => {
  return (
    <Provider store={store}>
      <GestureHandlerRootView style={styles.container}>
        <App />
      </GestureHandlerRootView>
    </Provider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
AppRegistry.registerComponent(appName, () => MainApp);

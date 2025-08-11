// App.js
import React from 'react';
import { Provider } from 'react-redux';
import store from '../store/index';
import { SafeAreaView, StatusBar } from 'react-native';
import UserListScreen from '../screens/UserListScreen';

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaView style={{ flex: 1 }}>
        <StatusBar barStyle="dark-content" />
        <UserListScreen />
      </SafeAreaView>
    </Provider>
  );
}

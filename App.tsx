import React from 'react';
import {StatusBar} from 'react-native';
import {HomeScreen} from './src/screens';
import {SafeAreaView} from 'react-native-safe-area-context';
const App = () => {
  return (
    <SafeAreaView style={{flex: 1}}>
      <StatusBar barStyle="light-content" backgroundColor="#3498db" />
      <HomeScreen />
    </SafeAreaView>
  );
};
export default App;

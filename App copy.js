import React, { Component } from 'react';
import { SafeAreaView } from "react-native";
import { WebView } from 'react-native-webview';
import OneSignal from 'react-native-onesignal';


export default function App() {

  OneSignal.setAppId("847ed31a-a005-4e57-95c9-02b56c968b28");
  return (
    <SafeAreaView style={{ flex: 1}}>
      <WebView
        source={{ uri: 'https://deliverydireto.com.br/icemania/icemania' }}
      />
    </SafeAreaView>
  );
}
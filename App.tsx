import { WebView } from 'react-native-webview';
import appBuildNumbers from './app.json';

export default function App() {
 
  return (
    <WebView
      source={{ uri: 'https://web.waziper.com.br' }}
     // style={{ marginTop: 20 }}
    />
  );
}

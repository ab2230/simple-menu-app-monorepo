import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { Provider as PaperProvider } from 'react-native-paper';
import store from './src/reducers/store';
import Router from './src/Router';

export default function App() {
  return (
    <SafeAreaProvider>
    <Provider store={store}>
      <PaperProvider>
        <Router />
      </PaperProvider>
    </Provider>
  </SafeAreaProvider>
  );
}

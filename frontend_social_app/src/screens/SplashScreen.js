import { useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import styles from './styles/SplashScreen.styles';
import { getToken } from '../utils/tokenStorage';

export default function SplashScreen({
  navigation,
}) {
  useEffect(() => {
    checkLogin();
  }, []);

  const checkLogin = async () => {
    const token = await getToken();

    if (token) {
      navigation.replace('Home');
    } else {
      navigation.replace('Login');
    }
  };

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" />
    </View>
  );
}
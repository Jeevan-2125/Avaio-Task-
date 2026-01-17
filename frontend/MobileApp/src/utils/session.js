import AsyncStorage from '@react-native-async-storage/async-storage';

export const logoutUser = async () => {
  await AsyncStorage.clear();
};

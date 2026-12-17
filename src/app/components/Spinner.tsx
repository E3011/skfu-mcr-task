import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

export function Spinner() {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#25eb77" />
      <Text style={styles.text}>Загрузка IP...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  text: {
    fontSize: 16,
    color: '#4b5563',
  },
});
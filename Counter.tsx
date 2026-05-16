import React from 'react';
import { View, Text, Button, StyleSheet, ActivityIndicator } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from './store';
import { increment, decrement, fetchPostsCount } from './counter.slice';
import { useAppDispatch } from './hooks';

const Counter = () => {
  const dispatch = useAppDispatch();
  const { value, status, error } = useSelector((state: RootState) => state.counter);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Meylani - 00000098358</Text>
      <Text style={styles.count}>{value}</Text>

      <View style={styles.buttons}>
        <Button title="Increment" onPress={() => dispatch(increment())} />
        <Button title="Decrement" onPress={() => dispatch(decrement())} />
      </View>

      <View style={styles.fetchButton}>
        <Button
          title="Fetch Posts Count"
          onPress={() => dispatch(fetchPostsCount())}
          color="purple"
        />
      </View>

      {status === 'loading' && <ActivityIndicator style={{ marginTop: 10 }} />}
      {status === 'succeeded' && <Text style={styles.status}>Fetched! Count: {value}</Text>}
      {status === 'failed' && <Text style={styles.error}>Error: {error}</Text>}
    </View>
  );
};

export default Counter;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: 8,
  },
  title: {
    fontSize: 16,
    marginBottom: 12,
  },
  count: {
    fontSize: 48,
    fontWeight: 'bold',
  },
  buttons: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 8,
  },
  fetchButton: {
    marginTop: 8,
    width: 200,
  },
  status: {
    color: 'green',
    marginTop: 8,
  },
  error: {
    color: 'red',
    marginTop: 8,
  },
});
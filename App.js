import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import Counter from './Counter';
import Profile from './Profile';

export default function App() {
  const [count, setCount] = useState(0);
  const [inputNama, setInputNama] = useState('');
  const [displayNama, setDisplayNama] = useState('Anonymous');
  const [displayUmur, setDisplayUmur] = useState(0);

  const handleIncrement = () => {
    setCount(count + 1);
  };

  const handleDecrement = () => {
    setCount(count - 1);
  };

  const handlePassValue = () => {
    setDisplayNama(inputNama !== '' ? inputNama : 'Anonymous');
    setDisplayUmur(count);
  };

  return (
    <View style={styles.container}>
      <Profile nama={displayNama} umur={displayUmur} />
      <Counter
        value={count}
        handleDecrement={handleDecrement}
        handleIncrement={handleIncrement}
        handlePassValue={handlePassValue}
      />
      <TextInput
        style={styles.input}
        placeholder="Input your name here"
        value={inputNama}
        onChangeText={(text) => setInputNama(text)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    width: 200,
    marginTop: 10,
  },
});
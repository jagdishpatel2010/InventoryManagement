import React, { useContext, useState } from 'react';
import { View, Text, Button, TextInput, StyleSheet, Alert } from 'react-native';
import { InventoryContext } from '../contexts/InventoryContext';

export default function AddItemScreen({ navigation }) {
  const { addItem } = useContext(InventoryContext);
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [description, setDescription] = useState('');

  const handleSave = () => {
    if (!name.trim() || !quantity.trim()) {
      Alert.alert('Missing fields', 'Please enter a name and quantity.');
      return;
    }

    addItem({
      name: name.trim(),
      quantity: Number(quantity),
      description: description.trim() || 'No description.',
    });
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Item name</Text>
      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="e.g. Laptop"
        style={styles.input}
      />
      <Text style={styles.label}>Quantity</Text>
      <TextInput
        value={quantity}
        onChangeText={setQuantity}
        placeholder="e.g. 12"
        keyboardType="numeric"
        style={styles.input}
      />
      <Text style={styles.label}>Description</Text>
      <TextInput
        value={description}
        onChangeText={setDescription}
        placeholder="Optional details"
        style={[styles.input, styles.multilineInput]}
        multiline
      />
      <View style={styles.buttonRow}>
        <Button title="Save Item" onPress={handleSave} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#eef4fb',
  },
  label: {
    marginTop: 12,
    marginBottom: 6,
    fontSize: 16,
    color: '#34405c',
  },
  input: {
    borderWidth: 1,
    borderColor: '#aac4e0',
    borderRadius: 10,
    padding: 12,
    backgroundColor: '#fff',
    fontSize: 16,
  },
  multilineInput: {
    minHeight: 96,
    textAlignVertical: 'top',
  },
  buttonRow: {
    marginTop: 24,
  },
});

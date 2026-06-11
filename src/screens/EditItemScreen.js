import React, { useContext, useState, useEffect } from 'react';
import { View, Text, Button, TextInput, StyleSheet, Alert } from 'react-native';
import { InventoryContext } from '../contexts/InventoryContext';

export default function EditItemScreen({ route, navigation }) {
  const { itemId } = route.params;
  const { items, updateItem, deleteItem } = useContext(InventoryContext);
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    const item = items.find(entry => entry.id === itemId);
    if (item) {
      setName(item.name);
      setQuantity(String(item.quantity));
      setDescription(item.description);
    }
  }, [itemId, items]);

  const handleUpdate = () => {
    if (!name.trim() || !quantity.trim()) {
      Alert.alert('Missing fields', 'Please enter a name and quantity.');
      return;
    }

    updateItem(itemId, {
      name: name.trim(),
      quantity: Number(quantity),
      description: description.trim() || 'No description.',
    });
    navigation.goBack();
  };

  const handleDelete = () => {
    Alert.alert('Delete Item', 'Remove this item from inventory?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          deleteItem(itemId);
          navigation.navigate('Inventory');
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Item name</Text>
      <TextInput value={name} onChangeText={setName} style={styles.input} />
      <Text style={styles.label}>Quantity</Text>
      <TextInput value={quantity} onChangeText={setQuantity} keyboardType="numeric" style={styles.input} />
      <Text style={styles.label}>Description</Text>
      <TextInput
        value={description}
        onChangeText={setDescription}
        style={[styles.input, styles.multilineInput]}
        multiline
      />
      <View style={styles.buttonRow}>
        <Button title="Update Item" onPress={handleUpdate} />
      </View>
      <View style={styles.deleteButton}>
        <Button title="Delete Item" color="#d9534f" onPress={handleDelete} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f6f9ff',
  },
  label: {
    marginTop: 12,
    marginBottom: 6,
    fontSize: 16,
    color: '#28314b',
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
  deleteButton: {
    marginTop: 14,
  },
});

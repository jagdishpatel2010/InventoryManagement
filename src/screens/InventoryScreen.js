import React, { useContext } from 'react';
import { View, Text, Button, Image, StyleSheet, ScrollView } from 'react-native';
import { InventoryContext } from '../contexts/InventoryContext';
import ItemCard from '../components/ItemCard';
import { localImageSource } from '../data/localImage';

export default function InventoryScreen({ navigation }) {
  const { items } = useContext(InventoryContext);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Inventory List</Text>
      <Image style={styles.localImage} source={localImageSource} />
      {items.length === 0 ? (
        <Text style={styles.emptyText}>No items found. Add one to get started.</Text>
      ) : (
        items.map(item => (
          <ItemCard
            key={item.id}
            item={item}
            onEdit={() => navigation.navigate('EditItem', { itemId: item.id })}
          />
        ))
      )}
      <View style={styles.addButton}>
        <Button title="Add New Item" onPress={() => navigation.navigate('AddItem')} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#f3f7fb',
  },
  heading: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 12,
    color: '#21325e',
  },
  localImage: {
    width: '100%',
    height: 180,
    borderRadius: 14,
    marginBottom: 16,
    backgroundColor: '#dbe9ff',
  },
  emptyText: {
    fontSize: 16,
    color: '#5c6b8b',
    marginVertical: 24,
    textAlign: 'center',
  },
  addButton: {
    marginTop: 16,
  },
});

import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function ItemCard({ item, onEdit }) {
  return (
    <View style={styles.card}>
      <View>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.quantity}>Qty: {item.quantity}</Text>
        <Text style={styles.description}>{item.description}</Text>
      </View>
      <View style={styles.actionButton}>
        <Button title="Edit" onPress={() => onEdit(item)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 3,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
  },
  quantity: {
    marginTop: 4,
    color: '#555',
  },
  description: {
    marginTop: 6,
    color: '#777',
  },
  actionButton: {
    marginLeft: 12,
  },
});

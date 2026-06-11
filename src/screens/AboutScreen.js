import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';
import { localImageSource } from '../data/localImage';

export default function AboutScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>About Inventory Manager</Text>
      <Image style={styles.image} source={localImageSource} />
      <Text style={styles.text}>
        This app demonstrates a simple React Native + Expo inventory manager. It includes:
      </Text>
      <View style={styles.bulletList}>
        <Text style={styles.bullet}>• Navigation between pages</Text>
        <Text style={styles.bullet}>• Simple add, edit, delete CRUD operations</Text>
        <Text style={styles.bullet}>• Inline and internal styling</Text>
        <Text style={styles.bullet}>• Local and remote image usage</Text>
      </View>
      <Text style={styles.note}>
        The app stores data in memory. You can expand it later to save inventory using local storage or a backend API.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#ffffff',
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#192a56',
    marginBottom: 14,
  },
  image: {
    width: '100%',
    height: 220,
    borderRadius: 14,
    marginBottom: 16,
    backgroundColor: '#d9eaf7',
  },
  text: {
    fontSize: 16,
    color: '#3b4a6b',
    lineHeight: 22,
    marginBottom: 12,
  },
  bulletList: {
    marginLeft: 8,
  },
  bullet: {
    fontSize: 16,
    color: '#34405c',
    marginBottom: 8,
  },
  note: {
    marginTop: 20,
    color: '#5c6b8b',
    fontSize: 15,
    lineHeight: 22,
  },
});

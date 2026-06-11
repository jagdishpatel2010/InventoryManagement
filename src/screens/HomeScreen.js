import React from 'react';
import { View, Text, Button, Image, StyleSheet, ScrollView } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Inventory Manager</Text>
      <Image
        style={styles.heroImage}
        source={require('../../assets/banner.png')}
      />
      <Text style={styles.subtitle}>
        Build and manage a simple inventory with add, edit, and delete flows.
      </Text>
      <View style={styles.buttonGroup}>
        <View style={styles.buttonWrapper}>
          <Button title="View Inventory" onPress={() => navigation.navigate('Inventory')} />
        </View>
        <View style={styles.buttonWrapper}>
          <Button title="About" onPress={() => navigation.navigate('About')} />
        </View>
      </View>
      <View style={styles.infoBox}>
        <Text style={styles.infoText}>Use this mobile app to organize stock, track quantities, and update items fast.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#eef7ff',
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    marginBottom: 16,
    color: '#1b3d8a',
  },
  heroImage: {
    width: '100%',
    height: 200,
    borderRadius: 16,
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 22,
    color: '#344055',
    textAlign: 'center',
  },
  buttonGroup: {
    width: '100%',
  },
  buttonWrapper: {
    marginBottom: 12,
  },
  infoBox: {
    marginTop: 24,
    padding: 16,
    borderRadius: 14,
    backgroundColor: '#ffffff',
    width: '100%',
  },
  infoText: {
    color: '#13294b',
    fontSize: 15,
    lineHeight: 22,
  },
});

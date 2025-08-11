// src/components/UserCard.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const UserCard = React.memo(({ user }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{user.name}</Text>
      <Text style={styles.email}>{user.email}</Text>
      <View style={styles.addressBox}>
        <Text style={styles.address}>{user.addressString}</Text>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#afd6f5ff',
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 12,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
    borderWidth: 1,
    borderColor: '#f0f0f0'
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 6,
    color: '#222'
  },
  email: {
    color: '#555',
    marginBottom: 10,
    fontSize: 14
  },
  addressBox: {
    backgroundColor: '#f5f5f5ff',
    padding: 8,
    borderRadius: 8
  },
  address: {
    color: '#666',
    fontSize: 13
  }
});

export default UserCard;

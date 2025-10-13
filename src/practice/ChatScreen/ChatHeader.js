import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const ChatHeader = () => {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>Chat</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#fff',
    paddingVertical: 15,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
});

export default ChatHeader;

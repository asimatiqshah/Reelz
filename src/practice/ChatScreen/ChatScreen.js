import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import ChatHeader from './ChatHeader';
import ChatInput from './ChatInput';
import MessageList from './MessageList';

const ChatScreen = () => {
  return (
    <View style={styles.container}>
      <ChatHeader />
      <View style={styles.messageListContainer}>
        <MessageList />
      </View>
      <ChatInput />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fafafa',
  },
  messageListContainer: {
    flex: 1,
  },
});

export default ChatScreen;

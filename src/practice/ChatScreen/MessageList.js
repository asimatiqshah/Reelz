import { FlatList, StyleSheet, Text, View } from "react-native"
import Message from "./Message";
import { useRef, useState } from "react";

const MessageList = () => {
    const user = useRef(0); //current userId is 0
    const [messages, setMessages] = useState([
        { user: 0, time: "11:58", content: "Hi, I need help with my account." },
        { user: 1, time: "11:59", content: "Hello! Sure, I’d be happy to help. What issue are you facing?" },
        { user: 0, time: "12:00", content: "I can’t log in to my account." },
        { user: 1, time: "12:01", content: "Okay, are you seeing any specific error message?" },
        { user: 0, time: "12:02", content: "Yes, it says 'Invalid credentials' even though I’m sure my password is correct." },
    ]);
    return (
        <View style={styles.container}>
            <FlatList

                data={messages}
                renderItem={({ item }) => (
                    <Message
                        time={item.time}
                        isLeft={user.current !== item.user}
                        message={item.content} />
                )}
                contentContainerStyle={{ paddingVertical: 30 }}
            />
        </View>
    )
}

export default MessageList;

const styles = StyleSheet.create({
    container: {
        flex: 1
    }
})
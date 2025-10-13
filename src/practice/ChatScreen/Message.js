import { StyleSheet, Text, View } from "react-native"

const Message = ({ time, isLeft, message }) => {

    return (
        <View style={[styles.container,isLeft?styles.leftContainer:styles.rightContainer]}>
            <View style={[styles.messageContainer,isLeft?styles.leftMessageContainer:styles.rightMessageContainer]}>
                <View style={styles.messageView}>
                    <Text>{message}</Text>
                </View>
                <View style={styles.timeView}>
                    <Text style={styles.time}>{time}</Text>
                </View>
            </View>
        </View>
    )
}

export default Message;

const styles = StyleSheet.create({
    container: {
        width: "100%",
        paddingHorizontal: 10,
        marginVertical: 5,
    },
    messageContainer: {
        maxWidth: "80%",
        borderRadius: 15,
        padding: 8,
        paddingBottom: 5,
    },
    message: {
        fontSize: 16,
        lineHeight: 22,
    },
    messageView: {
        marginBottom: 2,
    },
    time: {
        fontSize: 12,
    },
    timeView: {
        alignSelf: "flex-end",
    },
    leftContainer: {
        alignItems: "flex-start",
    },
    rightContainer: {
        alignItems: "flex-end",
    },
    leftMessageContainer: {
        backgroundColor: "#f0f0f0", // Light grey
        borderTopLeftRadius: 0,
    },
    rightMessageContainer: {
        backgroundColor: "#dcf8c6", // WhatsApp green shade
        borderTopRightRadius: 0,
    },
})
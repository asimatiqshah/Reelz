import { SafeAreaView, StyleSheet, View, ViewStyle } from "react-native"
import { Colors } from "../../constants/Colors";
import { FC, ReactNode } from "react";


interface CustomSafeAreaViewProps {
    children:ReactNode,
    style?:ViewStyle
}

const CustomSafeAreaView : FC<CustomSafeAreaViewProps> = ({children,style})=>{
    return(
        <SafeAreaView style={[styles.container,style]}>
            <View style={style}>{children}</View>
        </SafeAreaView>
    )
}

export default CustomSafeAreaView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: Colors.background,
  },
});
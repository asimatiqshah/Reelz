import { Image, StyleSheet, TouchableOpacity, View } from "react-native"
import CustomText from "./CustomText"
import { FC } from "react"


interface SocialButtonHorizontalProps {
    text?:string,
    textColor?:string,
    backgroundColor?:string,
    onPress:()=>void

}

const SocialButtonHorizontal:FC<SocialButtonHorizontalProps> = ({text,textColor,backgroundColor,onPress}) => {
    return (
        <TouchableOpacity style={[styles.container,{backgroundColor}]} activeOpacity={0.5} onPress={onPress}>
            <View style={styles.innerContainer}>
                <Image source={require('../../assets/icons/google.png')} style={{ width: 25, height: 25 }} />
                <CustomText style={{ color: textColor }}>{text}</CustomText>
            </View>
        </TouchableOpacity>
    )
}
export default SocialButtonHorizontal;

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 10,
        paddingVertical: 10,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 20,
         width: '90%',
         marginVertical:20
    },
    innerContainer:{
        flexDirection:'row',
        justifyContent:'center',
        alignItems:'center',
        gap: 8, 
    }
});
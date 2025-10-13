import { Alert, StyleSheet, View } from "react-native";
import { Colors } from "../constants/Colors";
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withTiming } from "react-native-reanimated";
import { useEffect } from "react";
import { screenWidth } from "../utils/Scaling";
import { token_storage } from "../redux/reduxStorage";
import { jwtDecode, JwtPayload } from "jwt-decode";
import { navigationRef, resetAndNavigate } from "../navigation/NavigationUtil";
import { refresh_tokens } from "../redux/apiConfig";
import { refetchUser } from "../redux/actions/userAction";
import { useAppDispatch } from "../redux/reduxHook";



interface DecodedToken extends JwtPayload {
    //We only need exp here
    exp: number;
}

const SplashScreen = () => {
    const dispatch = useAppDispatch();

    const tokenCheck = async () => {
        const accessToken = token_storage.getString('accessToken') as string;
        const refreshToken = token_storage.getString('refreshToken') as string;

        if (accessToken) {
            const decodedAccessToken = jwtDecode<DecodedToken>(accessToken);
            const decodedRefreshToken = jwtDecode<DecodedToken>(refreshToken);

            const currentTime = Date.now() / 1000;

            if (decodedRefreshToken?.exp < currentTime) {
                resetAndNavigate('LoginScreen');
                Alert.alert('Session Expired', 'Please Login Again')
            }

            if (decodedAccessToken?.exp < currentTime) {
                try {
                    refresh_tokens();
                    //CALL REFETCH USER WITH HIGH ORDER WAY - REDUX THUNK WAY
                    dispatch(refetchUser());
                } catch (error) {
                    Alert.alert('There was an error');
                    return false;
                }
            }

            resetAndNavigate('BottomTab');
            return true;

        }
        resetAndNavigate('LoginScreen');
        return false;
    }


    //1 continous change hona wala variable
    //2 scale up and scale down animation in useEffect
    //3 create animatedstyle
    //4 transform in AnimatedImage
    //5 withRepeat basic syntax  withRepeat(animation,infinite,reverse)
    //6 withTiming basic syntax withTiming(new value,{duration}) 

    const scale = useSharedValue<number>(1);

    useEffect(() => {
        scale.value = withRepeat(withTiming(1.2, { duration: 2000 }),-1,true);        
    }, []);
    //But with Reanimated’s withTiming, withRepeat, withSpring, etc. → ✅ no cleanup is required.

    const animatedStyle = useAnimatedStyle<{
        transform: { scale: number }[]
    }>(() => {
        return {
            transform: [{ scale: scale.value }]
        }
    });


    //CALLING TOKEN CHECK TAMPORARILY
    useEffect(()=>{
        tokenCheck();
    },[]);

    return (
        <View style={styles.container}>
            <Animated.Image
                source={require('../assets/images/logo_bg.png')}
                style={[{ width: screenWidth * 0.4, height: screenWidth * 0.4 }, animatedStyle]}
            />
        </View>
    )
}
export default SplashScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
        justifyContent: 'center',
        alignItems: 'center'
    }
})
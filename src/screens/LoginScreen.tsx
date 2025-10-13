import LottieView from "lottie-react-native";
import { ActivityIndicator, Alert, StyleSheet, View } from "react-native";
import CustomSafeAreaView from "../components/global/CustomSafeAreaView";
import { RFValue } from "react-native-responsive-fontsize";
import CustomText from "../components/global/CustomText";
import LinearGradient from "react-native-linear-gradient";
import { Colors } from "../constants/Colors";
import SocialButtonHorizontal from "../components/global/SocialButtonHorizontal";

//GOOGLE IMPORT
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { navigationRef } from "../navigation/NavigationUtil";
import { useState } from "react";
// import Config from "react-native-config";


const LoginScreen = () => {

    const [isLoading, setIsLoading] = useState(false);

    const googleSignInHandler = async () => {

        //Configuration
        GoogleSignin.configure({
            webClientId: '430408708075-9nj2pp53ffcf17v9crt7eipkc76a7mr6.apps.googleusercontent.com', // client ID of type WEB for your server. Required to get the `idToken` on the user object, and for offline access.
            offlineAccess: false, // if you want to access Google API on behalf of the user FROM YOUR SERVER
        });

        try {
            setIsLoading(true);
            await GoogleSignin.hasPlayServices();
            const response = await GoogleSignin.signIn();
            console.log(response);
            response.type == 'success' && Alert.alert('Google Login Success');
        } catch (error) {
            console.log("Google Sign-In Error:", error);
        }
        finally {
            setIsLoading(false);
        }

    }


    return (
        <CustomSafeAreaView style={styles.container}>
            <View style={styles.lottieContainer}>
                <LottieView autoPlay loop style={styles.lottie} source={require("../assets/animations/login.json")} />
            </View>
            <View style={styles.titleContainer}>
                <LinearGradient
                    colors={['transparent', Colors.text, 'transparent']}
                    start={{ x: 0, y: 0.5 }}
                    end={{ x: 1, y: 0.5 }}
                    style={styles.linearGradient}
                />
                <CustomText variant="h1">Reelzzz</CustomText>
                <LinearGradient
                    colors={['transparent', Colors.text, 'transparent']}
                    start={{ x: 0, y: 0.5 }}
                    end={{ x: 1, y: 0.5 }}
                    style={styles.linearGradient}
                />
            </View>
            <CustomText variant="h6">Rewarding Every Moment for Creators and Viewers.</CustomText>

            {
                isLoading == false ?
                    <SocialButtonHorizontal text="Continue with Google" textColor="black" backgroundColor="white" onPress={googleSignInHandler} />
                    :
                    <ActivityIndicator style={{marginTop:10}} size="large" color="white" />
            }
        </CustomSafeAreaView>
    )
}
export default LoginScreen;

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        paddingTop: 40,
        width: '100%',
    },
    lottieContainer: {
        width: RFValue(220),
        height: RFValue(220)
    },
    lottie: {
        width: '100%',
        height: '100%',
    },
    linearGradient: {
        flex: 1, // check parent row is flex direction row
        height: 1,
    },
    titleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 20,
        gap: 20
    }
});
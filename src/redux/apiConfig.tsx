import axios from "axios";
import { BASE_URL, REFRESH_TOKEN } from "./API";
import { token_storage } from "./reduxStorage";
import { resetAndNavigate } from "../navigation/NavigationUtil";
import { Alert } from "react-native";

const appAxios = axios.create({
    baseURL: BASE_URL
});

//1.REQUEST
//2.RESPONSE


// 1.Request Interceptor

appAxios.interceptors.request.use(async(config) => {
        const accessToken = token_storage.getString('accessToken') as string;
        if (accessToken) {
            config.headers.Authorization = `Bearer ${accessToken}`;
        }
        return config;
    },
    (error) => {
        // Handle request error
        return Promise.reject(error);
    }
);

// 2.Response Interceptor
appAxios.interceptors.response.use(
    (response)=>{
         // Modify response if needed
        return response;
    },
    async (error)=>{
         // Handle response errors (e.g., 401 Unauthorized)
         if(error?.response && error?.response.status === 401 ){
            try {
                const updatedAccessToken = await refresh_tokens();
                if(updatedAccessToken){
                    error.config.headers.Authorization = `Bearer ${updatedAccessToken}`
                }
                return appAxios(error.config);

            } catch (error) {
                 console.log('Error Refreshing Token');
            }
         }

         // Handle response errors if !== 401
         if(error?.response && error?.response.status !== 401){
            const errorMsg = error?.response.data.msg || 'something went wrong';
            Alert.alert(errorMsg);
         }
         return Promise.reject(error);
    }
);

export default appAxios;


export const refresh_tokens = async ()=>{
    try {
        const refresh_token = token_storage.getString('refreshToken');
        const response = await axios.post(REFRESH_TOKEN,{refresh_token});

        const newAccessToken = response?.data?.accessToken;
        const newRefresh_token = response?.data?.refresh_token;
        token_storage.set('accessToken',newAccessToken);
        token_storage.set('refreshToken',newRefresh_token);
        return newAccessToken;

    } catch (error) {
        console.log('REFRESH TOKEN ERROR');
        token_storage.clearAll();
        resetAndNavigate('LoginScreen');
    }
}
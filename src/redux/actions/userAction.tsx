import appAxios from "../apiConfig";
import { setUser } from "../reducers/userSlice";

export function refetchUser (){
    return async function(dispatch: any){
         try {
            let res = await appAxios.get('/user/profile');
            dispatch(setUser(res?.data?.user));
         } catch (error) {
            console.log('PROFILE ->', error);
         }
    }
}
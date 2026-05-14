import type { UserCredI } from "./UserCredI";
import type { UserErrorI } from "./UserErrorI";
import type { UserTypes } from "./UserTypes";

export interface LoginContextI {
    loginStatus:boolean,
    currentUser:UserTypes | null,
    loginError:UserErrorI | null,
    userLogin:(x:UserCredI)=>Promise<void>,
    userLogout:()=>void
}
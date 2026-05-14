import React, { createContext, type ReactNode } from 'react'
import { useState } from 'react'
import type { UserCredI } from '../types/UserCredI';
import type { UserErrorI } from '../types/UserErrorI';
import { useRouteLoaderData } from 'react-router-dom';
import type { LoginContextI } from '../types/LoginContextI';
import type { UserTypes } from '../types/UserTypes';

export const LoginContextObject = createContext<LoginContextI>({
    loginStatus:false,
    currentUser:null,
    loginError:null,
    userLogin:async(x:UserCredI)=>{},
    userLogout:()=>{}

})

function LoginContext({children}:{children:ReactNode}) {

    const [loginStatus, setLoginStatus]= useState<boolean>(false)
    const[currentUser,setCurrentUser] = useState<UserTypes | null >(null);
    const[loginError, setLogInError] = useState<UserErrorI | null >(null);

 
   const userLogin = async (userCredObj:UserCredI)=>{
    try{
    const res = await fetch ("http://localhost:3000/user-api/user-login",{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify(userCredObj)

    });
    if(!res.ok){
        const errorData:UserErrorI = await res.json();
        throw new Error(errorData.message)
        
    }

   const userData = await res.json();
   console.log(userData.token)

   localStorage.setItem("token",userData.token)
   setLoginStatus(true),
   setCurrentUser(userData.payload),
   setLogInError(null)
    } catch (err:any){
        console.log("Error Occured", err)
        setLoginStatus(false);
        setCurrentUser(null)
    }
   }

   const userLogout = ()=>{
    localStorage.removeItem("token")
    setLoginStatus(false);
    setCurrentUser(null);
    setLogInError(null);
   }

  return (
    <div>
      <LoginContextObject.Provider value={{loginStatus,loginError,currentUser,userLogin,userLogout}}></LoginContextObject.Provider>
    </div>
  )
}

export default LoginContext

import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile } from 'firebase/auth';
import { auth } from '../firebase/firebase.config';

const AuthProvider = ({children}) => {
    const[loading,setLoading] = useState(true);
    const[user,setUser] = useState(null);

    const createUser = (email,password) => {
        setLoading(true)
       return createUserWithEmailAndPassword(auth,email,password)
    };


    const signInUser = (email,password) => {
        setLoading(true)
        return signInWithEmailAndPassword(auth,email,password)
    }

    const updateUser = (updateData) => {
        setLoading(true)
        return updateProfile(auth.currentUser,updateData)
    }

    const logOut = () => {
        setLoading(true)
        return signOut(auth)
    }




    useEffect(()=>{
        const unsubscribe = onAuthStateChanged(auth,(currentUser)=> {
            setUser(currentUser)
            setLoading(false)
        });
        return ()=> {
            unsubscribe();
        }
    },[])

    const userInfo = {
        user,
        setUser,
        createUser,
        signInUser,
        updateUser,
        logOut,
        loading
    }

    return (
        <AuthContext value={userInfo}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;
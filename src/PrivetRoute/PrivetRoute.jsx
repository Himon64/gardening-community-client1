import React, { use } from 'react';
import { AuthContext } from '../context/AuthContext';
import Loading from '../pages/Loading';
import { Navigate } from 'react-router';

const PrivetRoute = ({children}) => {
    const{user,loading} = use(AuthContext);
    if(loading){
      return <Loading></Loading>
    }
    if(!user || !user?.email){
      return <Navigate to="/signin">

        </Navigate>
    }
    return <div>{children}</div>
};

export default PrivetRoute;
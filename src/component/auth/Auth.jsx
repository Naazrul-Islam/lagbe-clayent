import React from 'react';
import Navbar from '../Navber';
import ModernFooter from '../ModernFooter';
import AuthComponent from './AuthComponent';
import { Outlet } from 'react-router';

const Auth = () => {
    return (
        <div className='min-h-screen flex flex-col justify-between'>
            <Navbar></Navbar>
            <Outlet></Outlet>
            <ModernFooter></ModernFooter>
            
        </div>
    );
};

export default Auth;
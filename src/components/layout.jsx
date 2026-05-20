import React, { useContext } from 'react';
import Navbar from './navbar';
import { Outlet } from 'react-router';
import App from '../App';
import New_section from './new_section';
import Case_story_section from './case_story_section';
import Apply_to_be_investigator from './apply to be investigator';
import { authcontext } from '../provider/authprovider';
import Loading from './loading';

const Layout = () => {
    const {user,role,load}=useContext(authcontext)
    console.log("user is - ",user);
    return (
        <div>
            <Navbar />
            <Outlet /> 
     
            
        </div>
    );
};

export default Layout;
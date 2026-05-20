import React, { useContext } from 'react';
import Case_story_section from './case_story_section';
import Apply_to_be_investigator from './apply to be investigator';
import { authcontext } from '../provider/authprovider';

const User = () => {
    const {role}=useContext(authcontext)
    return (
        <div>
            <Case_story_section></Case_story_section>
           {role == "user" ? <Apply_to_be_investigator /> : null}
        </div>
    );
};

export default User;
import React, { useContext } from 'react';
import bannerpic from './bannerpic.png';
import InvestigationButton from './bannerbutton';
import { authcontext } from '../provider/authprovider';
import Loading from './loading';
import BottomRightMenu from './hambdown';
import BottomRightMenu2 from './hambdowninv';
import BottomRightMenu3 from './hambdownad';

const Banner = () => {
    const { user, role } = useContext(authcontext)

    return (
        <div className='w-full h-[620px] flex justify-center items-center'>
            <div className="relative w-full h-full">
                <img src={bannerpic} alt="Banner" className="w-full h-full object-cover" />

                <div className="absolute top-[61%] right-[56%] transform -translate-y-1/2">
                    <InvestigationButton />
                </div>
            </div>
            {role=="user"? <BottomRightMenu></BottomRightMenu>:null}
            {role=="investigator"? <BottomRightMenu2/>:null}
            {role=="admin"? <BottomRightMenu3/>:null}
        </div>

    );
};

export default Banner;
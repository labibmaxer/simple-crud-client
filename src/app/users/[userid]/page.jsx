import React from 'react';

const UserDetailPage = async ({params}) => {
    const { userid } = params;
    const user = await getUserbyId(userid);
    return (
        <div>
            <h2>User details </h2>
        </div>
    );
};

export default UserDetailPage;
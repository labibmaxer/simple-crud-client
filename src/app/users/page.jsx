import React from 'react';
import { getUsers } from '../lib/data';
import UsersTable from '../components/UsersTable';
import { deleteUser } from '../lib/actions';
import AddUsersModal from '../components/AddUsersModal';
import { createUser } from '../lib/actions';
const UsersPage = async () => {
    const users = await getUsers();
    return (
        <div>
            <div className='flex justify-between items-center'> 
                <h2>Users management : {users.length}</h2>
                <AddUsersModal createUserAction={createUser}></AddUsersModal>
            </div>
            <UsersTable users={users} deleteUserAction={deleteUser} ></UsersTable>
        </div>
    );
};

export default UsersPage;
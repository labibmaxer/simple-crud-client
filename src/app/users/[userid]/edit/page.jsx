import { Button, Form, Input, Label, Modal, TextField } from '@heroui/react';
import React from 'react';
import { getUserbyId } from '../../../lib/data'; 
import { updateUser } from '../../../lib/actions';
const UserEditPage = async ({ params }) => {
  const { userid } = await params;
  const user = await getUserbyId(userid);
    console.log('editing user ', user );
    const updateUserWrapper = async (formData) => {
        'use server';
        return updateUser(userid, formData);
    }
    return (
        <div>
            <h2>editing user: {user.name}</h2>
            <div className='w-1/2 mx-auto'>
        <Form action={updateUserWrapper} className="flex flex-col gap-4" id="contact-form" >
                         <TextField className="w-full" name="name" defaultValue={user.name} type="text" variant="secondary">
                           <Label>Name</Label>
                           <Input placeholder="Enter your name" />
                         </TextField>
                         <TextField className="w-full" name="email" defaultValue={user.email} type="email" variant="secondary">
                           <Label>Email</Label>
                           <Input placeholder="Enter your email" />
                         </TextField>
                         <TextField className="w-full" name="role" defaultValue={user.role} type="text" variant="secondary">
                           <Label>Role</Label>
                           <Input placeholder="Enter your role" />
                         </TextField>
                           <Modal.Footer>
                         <Button slot="close" variant="secondary">
                      cancel 
                     </Button>
                     <Button type="submit" slot="close" variant="secondary">
                      edit user
                     </Button>
                       
                    
                   </Modal.Footer>
                       </Form>
            </div>
        </div>
    );
};

export default UserEditPage;
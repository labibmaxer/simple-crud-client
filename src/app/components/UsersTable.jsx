'use client';
import React from 'react';
import { Table } from '@heroui/react';
import Link from 'next/link';
import { Button } from '@heroui/react';
import { AlertDialog } from '@heroui/react';
// import { deleteUser } from '../lib/actions';

const UsersTable = ({users, deleteUserAction}) => {
    const handleDelete = async (userId) => { 
        //    await deleteUser(userId);
        await deleteUserAction(userId);
    }
    return (
        <Table>
    <Table.ScrollContainer>
      <Table.Content aria-label="Example table">
       <Table.Header>
  <Table.Column isRowHeader>Name</Table.Column>
  <Table.Column>Role</Table.Column>
  <Table.Column>Email</Table.Column>
  <Table.Column>Details</Table.Column>
</Table.Header>
        <Table.Body>
            {
                users.map(user => (
                    <Table.Row key={user._id}>
                        <Table.Cell>{user.name}</Table.Cell>
                        <Table.Cell>{user.role}</Table.Cell>
                        <Table.Cell>{user.email}</Table.Cell>
                        {/* <Table.Cell>{user.role}</Table.Cell> */}
                        <Table.Cell>
                            <Link href={`/users/${user._id}`} className="text-blue-500 hover:underline">
                                      <Button variant="outline">Detail</Button>
                                      </Link>
                                                                  <Link href={`/users/${user._id}/edit`} className="text-blue-500 hover:underline">

                                      <Button variant="outline">Edit</Button>
                                      </Link>
                                                                  
<AlertDialog>
      <Button variant="danger">Delete Project</Button>
      <AlertDialog.Backdrop>
        <AlertDialog.Container>
          <AlertDialog.Dialog className="sm:max-w-[400px]">
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>
              <AlertDialog.Icon status="danger" />
              <AlertDialog.Heading>Delete project permanently?</AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <p>
                This will permanently delete <strong>{user.name}</strong> and all of its
                data. This action cannot be undone.
              </p>
            </AlertDialog.Body>
            <AlertDialog.Footer>
              <Button slot="close" variant="tertiary">
                Cancel
              </Button>
              <Button onClick={() => handleDelete(user._id)} slot="close" variant="danger">
                Delete Project
              </Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </AlertDialog>

                                      
                                                          
                         </Table.Cell>

                    </Table.Row>
                ))
            }
  
        </Table.Body>
      </Table.Content>
    </Table.ScrollContainer>
    <Table.Footer>{/* Optional footer content */}</Table.Footer>
  </Table>
    );
};

export default UsersTable;
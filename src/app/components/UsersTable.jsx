import React from 'react';
import { Table } from '@heroui/react';
import Link from 'next/link';
import { Button } from '@heroui/react';
const UsersTable = ({users}) => {
    return (
        <Table>
    <Table.ScrollContainer>
      <Table.Content aria-label="Example table">
        <Table.Header>
          <Table.Column>Name</Table.Column>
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
                                      <Button variant="outline">Edit</Button>
                                      <Button variant="danger">Delete</Button>
                                                            </Link>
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
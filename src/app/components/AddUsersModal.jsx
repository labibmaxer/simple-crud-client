"use client";
import {Envelope} from "@gravity-ui/icons";
import { Plus } from "@gravity-ui/icons";
import {
  Button,
  Form,
  Input,
  Label,
  Modal,
  Surface,
  TextField,
  useOverlayState,
} from "@heroui/react";

import React from 'react';

const AddUsersModal = () => {
    return (
        <div>
            <Modal >
      <Button variant="secondary">Add User</Button>
      <Modal.Backdrop>
        <Modal.Container placement="auto">
          <Modal.Dialog className="sm:max-w-md">
            <Modal.CloseTrigger />
            <Modal.Header>
         
              <Modal.Heading>Add User</Modal.Heading>
              
            </Modal.Header>
            <Modal.Body className="p-6">
              <Surface variant="default">
                <Form className="flex flex-col gap-4" id="contact-form" >
                  <TextField className="w-full" name="name" type="text" variant="secondary">
                    <Label>Name</Label>
                    <Input placeholder="Enter your name" />
                  </TextField>
                  <TextField className="w-full" name="email" type="email" variant="secondary">
                    <Label>Email</Label>
                    <Input placeholder="Enter your email" />
                  </TextField>
                  <TextField className="w-full" name="role" type="text" variant="secondary">
                    <Label>Role</Label>
                    <Input placeholder="Enter your role" />
                  </TextField>
                
                </Form>
              </Surface>
            </Modal.Body>
            <Modal.Footer>
                  <Button slot="close" variant="secondary">
               cancel 
              </Button>
              <Button slot="close" variant="secondary">
                Add user
              </Button>
                
             
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
        </div>
    );
};

export default AddUsersModal;
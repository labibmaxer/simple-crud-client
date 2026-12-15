"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
export const createUser = async (formData) => {
'use server';
const newUser =  Object.fromEntries(formData);
  const res = await fetch("http://localhost:5000/users", {
    method: "POST",
    body: JSON.stringify(newUser),
    headers: {
      "Content-Type": "application/json",
    },
  });
  const data = await res.json();
     if(data.InsertedId){
    revalidatePath("/users");
     }
  return data;
}
export const updateUser = async (userId, formData) => {
    'use server';
    const updatedUser = Object.fromEntries(formData);
    const res = await fetch(`http://localhost:5000/users/${userId}`, {
      method: "PATCH",
      body: JSON.stringify(updatedUser),
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (!res.ok) {
  const errText = await res.text();
  throw new Error(`PATCH /users/${userId} failed (${res.status}): ${errText}`);
}
const data = await res.json();
    if(data.modifiedCount > 0){
    revalidatePath("/users");
    redirect('/users');
    }
    return data;
};
export const deleteUser = async (userId) => {
  const res = await fetch(`http://localhost:5000/users/${userId}`, {
    method: "DELETE",
  });
  const data = await res.json();
  console.log("after delete ", data);
  revalidatePath("/users");
  return data;
};

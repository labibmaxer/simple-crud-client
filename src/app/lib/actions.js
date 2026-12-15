"use server";

import { revalidatePath } from "next/cache";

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

export const deleteUser = async (userId) => {
  const res = await fetch(`http://localhost:5000/users/${userId}`, {
    method: "DELETE",
  });
  const data = await res.json();
  console.log("after delete ", data);
  revalidatePath("/users");
  return data;
};

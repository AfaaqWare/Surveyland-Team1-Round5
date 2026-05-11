import React from "react";
import ListUserForm from "@/modules/users/components/ListUserForm";
import CreateUserForm from "@/modules/users/components/CreateUserForm";
import ListUsers from "@/modules/users-nada/components/ListUsers";
export default function page() {
  return (
    <div>
      <ListUserForm />
      <CreateUserForm />
      {/* Nada w. Abdelfattah */}
      <p>nada ... </p>
      <ListUsers />
    </div>
  );
}

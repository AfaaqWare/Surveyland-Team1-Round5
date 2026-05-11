import React from "react";
import ListUserForm from "@/modules/users/components/ListUserForm";
import CreateUserForm from "@/modules/users/components/CreateUserForm";
import CreateUserFormHossam from "@/modules/users/components/CreateUserFormHossam";
import ListUserFormHossam from "@/modules/users/components/ListUserFormHossam";
export default function page() {
  return (
    <div>
      <ListUserFormHossam />
      <CreateUserFormHossam />
    </div>
  );
}

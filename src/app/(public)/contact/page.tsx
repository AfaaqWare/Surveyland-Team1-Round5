import React from "react";
import ListUserForm from "@/modules/users/components/ListUserForm";
import CreateUserForm from "@/modules/users/components/CreateUserForm";
import CreateUserFormNawsany from "@/modules/users/components/CreateUserFormNawsany";
export default function page() {
  return (
    <div>
      <ListUserForm />
      <CreateUserForm />
      <CreateUserFormNawsany />
      
    </div>
  );
}

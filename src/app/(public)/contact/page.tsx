import React from "react";
import ListUserForm from "@/modules/users/components/ListUserForm";
import CreateUserForm from "@/modules/users/components/CreateUserForm";
export default function page() {
  return (
    <div>
      <ListUserForm />
      <CreateUserForm />
    </div>
  );
}

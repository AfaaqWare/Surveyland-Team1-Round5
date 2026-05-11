import React from "react";
import ListUserForm from "@/modules/users/components/ListUserForm";
import CreateUserForm from "@/modules/users/components/CreateUserForm";
import ListUserFormYara from "@/modules/users/components/ListUserFormYara";
import CreateUserFormYara from "@/modules/users/components/createUserFormYara";
import MohamedMoamenListUsers from "@/modules/users/components/MohamedMoamenListUsers";
import MohamedMoamenCreateUserForm from "@/modules/users/components/MohamedMoamenCreateUserForm";
export default function page() {
  return (
    <div>
      <ListUserForm />
      <CreateUserForm />
      <ListUserFormYara/>
      <CreateUserFormYara/>
      <MohamedMoamenListUsers/>
      <MohamedMoamenCreateUserForm/>
    </div>
  );
}

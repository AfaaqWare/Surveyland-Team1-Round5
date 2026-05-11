import React from "react";
import ListUserForm from "@/modules/users/components/ListUserForm";
import CreateUserForm from "@/modules/users/components/CreateUserForm";
import MohamedMoamenListUsers from "@/modules/users/components/MohamedMoamenListUsers";
import MohamedMoamenCreateUserForm from "@/modules/users/components/MohamedMoamenCreateUserForm";
export default function page() {
  return (
    <div>
      <ListUserForm />
      <CreateUserForm />
      <MohamedMoamenListUsers/>
      <MohamedMoamenCreateUserForm/>
    </div>
  );
}

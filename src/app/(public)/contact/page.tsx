import React from "react";
import ListUserForm from "@/modules/users/components/ListUserForm";
import CreateUserForm from "@/modules/users/components/CreateUserForm";
import CreateUserFormNawsany from "@/modules/users/components/CreateUserFormNawsany";
import CreateUserFormHossam from "@/modules/users/components/CreateUserFormHossam";
import ListUserFormHossam from "@/modules/users/components/ListUserFormHossam";
import ListUsers from "@/modules/users-nada/components/ListUsers";
import { CreateUserFormN } from "@/modules/users-nada/components/CreateUserFormN";
import ListUserFormYara from "@/modules/users/components/ListUserFormYara";
import CreateUserFormYara from "@/modules/users/components/createUserFormYara";
import MohamedMoamenListUsers from "@/modules/users/components/MohamedMoamenListUsers";
import MohamedMoamenCreateUserForm from "@/modules/users/components/MohamedMoamenCreateUserForm";

export default function page() {
  return (
    <div>
      <ListUserForm />
      <CreateUserForm />
      <CreateUserFormNawsany />
      <ListUserFormHossam />
      <CreateUserFormHossam />
      <ListUsers />
      <CreateUserFormN />
      <ListUserFormYara />
      <CreateUserFormYara />
      <MohamedMoamenListUsers />
      <MohamedMoamenCreateUserForm />
    </div>
  );
}

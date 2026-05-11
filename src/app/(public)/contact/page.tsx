import React from "react";
import ListUserForm from "@/modules/users/components/ListUserForm";
import CreateUserForm from "@/modules/users/components/CreateUserForm";
import CreateUserFormNawsany from "@/modules/users/components/CreateUserFormNawsany";
import CreateUserFormHossam from "@/modules/users/components/CreateUserFormHossam";
import ListUserFormHossam from "@/modules/users/components/ListUserFormHossam";
export default function page() {
  return (
    <div>
      <ListUserFormHossam />
      <CreateUserFormHossam />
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
      
      {/* Nada w. Abdelfattah */}
      <div className="m-4 p-4 border border-2 w-fit">
        <p>nada ... </p>
        <ListUsers />
        <CreateUserFormN />
      </div>
      <ListUserFormYara/>
      <CreateUserFormYara/>
      <MohamedMoamenListUsers/>
      <MohamedMoamenCreateUserForm/>
    </div>
  );
}

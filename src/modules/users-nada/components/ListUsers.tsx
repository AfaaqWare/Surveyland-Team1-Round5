"use client";
import React from "react";
import { useGetUsers } from "../hooks/useGetUsers";

export default function ListUsers() {
  const { data, isPending } = useGetUsers();

  if (isPending) return "loading ...";
  if (!data) return "No users.";

  return (
    <div>
      {data.map((user) => (
        <li key={user.id} className="p-4">
          {user.id}, {user.name}, {user.email}
        </li>
      ))}
    </div>
  );
}

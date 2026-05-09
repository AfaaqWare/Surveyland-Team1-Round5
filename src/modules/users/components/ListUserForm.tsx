"use client";
import { useGetUsers } from "../hooks/useGetUsers";

export default function ListUserForm() {
  const { data, isPending } = useGetUsers();
  if (isPending) return "loading";
  if (!data) return "no user";

  return (
    <div>
      {data.map((user) => (
        <div key={user.id}>
          <h2>{user.id}</h2>
          <p>
            {user.name} - {user.email}
          </p>
        </div>
      ))}
    </div>
  );
}

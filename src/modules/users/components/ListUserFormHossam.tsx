"use client";
import { useGetUsersHossam } from "../hooks/useGetUsersHossam";
export default function ListUserFormHossam() {
  const { data, isPending } = useGetUsersHossam();

  if (isPending) return "Loading .....";

  return (
    <div>
      {data?.map((user) => (
        <div key={user.id} className="p-5 ds-bg-primary">
          <h1>{user.name}</h1>
          <p>{user.email}</p>
        </div>
      ))}
    </div>
  );
}

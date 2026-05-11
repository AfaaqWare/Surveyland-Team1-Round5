"use client";
import { useGetUsersMohamedMoamen } from "../hooks/useGetUsersMohamedMoamen";

export default function MohamedMoamenListUsers() {
  const { data, isPending } = useGetUsersMohamedMoamen();
  if (isPending) return "Loading...";
  if (!data) return "No Users Found";
  return (
    <div>
      {data.map((user) => (
        <div key={user.id}>
          <h1>{user.name}</h1>
          <h2>{user.email}</h2>
        </div>
      ))}
    </div>
  );
}

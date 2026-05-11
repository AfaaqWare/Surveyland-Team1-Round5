"use client";
import useGetUserYara from "../hooks/useGetUserYara"
export default function ListUserFormYara() {
    const {data,isPending}=useGetUserYara();
    if(isPending) return "loading";
    if(!data) return "no user"
  return (
    <div>
        {
            data.map((user)=>(
                <div key={user.id}>
                    <h2>{user.id}-{user.name}</h2>
                    <p>{user.email} {user.password}</p>
                </div>

            )

            )
        }
    </div>
  )
}

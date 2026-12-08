import { getUsers } from "@/api/api";

export default async function Home() {
   const users = await getUsers()

   return (
      <div>
         {users.map((user: any) => {
            <div key={user.id}>
               <h1>{user.name}</h1>
               <p>{user.email}</p>
            </div>
         })}
      </div>
   )
}
import { revalidateUsers } from "../actions/revalidate"

async function getUsers() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users", {
    next: { tags: ["users"] },
  })
  return res.json()
}

export default async function Page() {
  const users = await getUsers() 

  return (
       <div className="bg-white shadow-xl rounded-2xl p-8 w-[99vw] ">
        
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800"> Users</h1>

          <form action={revalidateUsers}>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 transition text-white px-5 py-2 rounded-lg shadow"
            >
               Refresh Cache
            </button>
          </form>
        </div>

        <div className="space-y-3">
          {users.map((u) => (
            <div
              key={u.id}
              className="p-4 bg-gray-50 hover:bg-blue-50 transition rounded-lg border"
            >
              <p className="text-lg font-semibold text-gray-700">{u.name}</p>
              <p className="text-sm text-gray-500">{u.email}</p>
            </div>
          ))}
        </div>

      </div>
 
  )
}
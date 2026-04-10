import Image from "next/image";

interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  image: string;
}

export default async function Users() {
  const res = await fetch("https://dummyjson.com/users");
  const data = await res.json();
  const users: User[] = data.users;

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-extrabold text-slate-800 mb-2">Users</h1>
        <div className="w-16 h-1 bg-indigo-400 rounded mb-8"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((user) => (
            <div key={user.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 flex items-center gap-4 hover:shadow-md transition">
              <Image
                src={user.image}
                alt={user.firstName}
                width={56}
                height={56}
                className="rounded-full border-2 border-indigo-100"
              />
              <div>
                <h2 className="font-semibold text-slate-800">{user.firstName} {user.lastName}</h2>
                <p className="text-slate-500 text-sm">{user.email}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
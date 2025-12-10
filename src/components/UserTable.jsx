export default function UserTable({ users, handleEdit, handleDelete }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow-lg overflow-x-auto w-full">
      <table className="min-w-full table-auto border border-gray-300">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-3 py-2 text-left">Name</th>
            <th className="border px-3 py-2 text-left">Email</th>
            <th className="border px-3 py-2 text-left">Age</th>
            <th className="border px-3 py-2 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan="4" className="text-center p-4">No users added</td>
            </tr>
          ) : (
            users.map((user, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="border px-3 py-2">{user.name}</td>
                <td className="border px-3 py-2">{user.email}</td>
                <td className="border px-3 py-2">{user.age}</td>
                <td className="border px-3 py-2 flex flex-col sm:flex-row gap-2">
                  <button className="bg-yellow-400 px-3 py-1 rounded hover:bg-yellow-500" onClick={() => handleEdit(index)}>Edit</button>
                  <button className="bg-red-500 px-3 py-1 rounded text-white hover:bg-red-600" onClick={() => handleDelete(index)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

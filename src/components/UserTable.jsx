import { useRecoilState } from "recoil";
import {
  usersState,
  editIndexState,
  nameState,
  emailState,
  ageState,
} from "../state/userState";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function UserTable({ filteredUsers }) {
  const { theme } = useContext(ThemeContext);
  const [users, setUsers] = useRecoilState(usersState);
  const [editIndex, setEditIndex] = useRecoilState(editIndexState);
  const [, setName] = useRecoilState(nameState);
  const [, setEmail] = useRecoilState(emailState);
  const [, setAge] = useRecoilState(ageState);

  const isDark = theme === "dark";

  const handleEdit = (i) => {
    setName(users[i].name);
    setEmail(users[i].email);
    setAge(users[i].age);
    setEditIndex(i);
  };

  const handleDelete = (i) => {
    setUsers(users.filter((_, idx) => idx !== i));
    if (editIndex === i) setEditIndex(null);
  };

  return (
    <div
      className={`p-4 md:p-6 rounded-xl shadow-lg w-full
        ${isDark ? "bg-gray-800 text-white" : "bg-white text-gray-900"}
      `}
    >
      <div className="overflow-x-auto w-full">
        <table className={`table-auto min-w-full border-collapse ${isDark ? "border-gray-600" : "border-gray-300"}`}>
          <thead>
            <tr className={`${isDark ? "bg-gray-700" : "bg-gray-200"}`}>
              <th className={`border px-4 py-2 text-left ${isDark ? "border-gray-600" : "border-gray-300"}`}>Name</th>
              <th className={`border px-4 py-2 text-left ${isDark ? "border-gray-600" : "border-gray-300"}`}>Email</th>
              <th className={`border px-4 py-2 text-left ${isDark ? "border-gray-600" : "border-gray-300"}`}>Age</th>
              <th className={`border px-4 py-2 text-left ${isDark ? "border-gray-600" : "border-gray-300"}`}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center p-4 opacity-70">No users found</td>
              </tr>
            )}
            {filteredUsers.map((user, index) => (
              <tr key={index} className={`transition-colors ${isDark ? "hover:bg-gray-700" : "hover:bg-gray-50"}`}>
                <td className={`border px-4 py-2 truncate max-w-xs ${isDark ? "border-gray-600" : "border-gray-300"}`}>{user.name}</td>
                <td className={`border px-4 py-2 truncate max-w-xs ${isDark ? "border-gray-600" : "border-gray-300"}`}>{user.email}</td>
                <td className={`border px-4 py-2 ${isDark ? "border-gray-600" : "border-gray-300"}`}>{user.age}</td>
                <td className={`border px-4 py-2 flex flex-col sm:flex-row gap-2 ${isDark ? "border-gray-600" : "border-gray-300"}`}>
                  <button className="bg-yellow-400 px-3 py-2 rounded hover:bg-yellow-500 w-full sm:w-auto font-semibold" onClick={() => handleEdit(index)}>Edit</button>
                  <button className="bg-red-500 px-3 py-2 rounded text-white hover:bg-red-600 w-full sm:w-auto font-semibold" onClick={() => handleDelete(index)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

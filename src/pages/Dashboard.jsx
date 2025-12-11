import { useState, useEffect, useMemo, useContext } from "react";
import { useRecoilState } from "recoil";
import {
  usersState,
  nameState,
  emailState,
  ageState,
  editIndexState,
} from "../state/userState";
import { TodoContext } from "../context/TodoContext";
import { ThemeContext } from "../context/ThemeContext";

export default function Dashboard() {
  const { theme } = useContext(ThemeContext);
  const [users, setUsers] = useRecoilState(usersState);
  const [name, setName] = useRecoilState(nameState);
  const [email, setEmail] = useRecoilState(emailState);
  const [age, setAge] = useRecoilState(ageState);
  const [editIndex, setEditIndex] = useRecoilState(editIndexState);
  const [search, setSearch] = useState("");
  const { todos = [] } = useContext(TodoContext);

  // Load/save users to localStorage
  useEffect(() => {
    const stored = localStorage.getItem("users");
    if (stored) setUsers(JSON.parse(stored));
  }, [setUsers]);
  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  // CRUD handlers
  const handleAddOrUpdateUser = () => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedAge = age.toString().trim();
    if (!trimmedName || !trimmedEmail || !trimmedAge) return alert("Please fill all fields");
    if (!/^[A-Za-z\s]+$/.test(trimmedName)) return alert("Name can only contain letters and spaces");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) return alert("Invalid email");
    const ageNumber = Number(trimmedAge);
    if (!ageNumber || ageNumber <= 0) return alert("Age must be positive");
    const userData = { name: trimmedName, email: trimmedEmail, age: ageNumber };
    if (editIndex !== null) {
      const updated = [...users];
      updated[editIndex] = userData;
      setUsers(updated);
      setEditIndex(null);
    } else setUsers([...users, userData]);
    setName("");
    setEmail("");
    setAge("");
  };
  const handleEdit = (i) => { setName(users[i].name); setEmail(users[i].email); setAge(users[i].age); setEditIndex(i); };
  const handleDelete = (i) => { setUsers(users.filter((_, idx) => idx !== i)); if (editIndex === i) setEditIndex(null); };

  const filteredUsers = useMemo(() => users.filter(u => u.name.toLowerCase().includes(search.toLowerCase())), [users, search]);

  // Stats
  const totalUsers = users.length;
  const averageAge = users.length ? (users.reduce((acc, u) => acc + Number(u.age), 0) / users.length).toFixed(1) : 0;
  const visibleUsers = filteredUsers.length;
  const totalTodos = todos.length;
  const completedTodos = todos.filter(t => t.completed).length;
  const pendingTodos = totalTodos - completedTodos;

  // Theme classes
  const bgMain = theme === "dark" ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900";
  const cardBg = theme === "dark" ? "bg-gray-800 text-white" : "bg-white text-gray-900";
  const inputBg = theme === "dark" ? "bg-gray-700 text-white border-gray-600" : "bg-white text-gray-900 border-gray-300";
  const btnPrimary = theme === "dark" ? "bg-blue-600 hover:bg-blue-700 text-white" : "bg-blue-600 hover:bg-blue-700 text-white";
  const btnEdit = theme === "dark" ? "bg-yellow-400 hover:bg-yellow-500 text-gray-900" : "bg-yellow-400 hover:bg-yellow-500 text-gray-900";
  const btnDelete = theme === "dark" ? "bg-red-500 hover:bg-red-600 text-white" : "bg-red-500 hover:bg-red-600 text-white";
  const tableHead = theme === "dark" ? "bg-gray-700 text-white" : "bg-gray-200 text-gray-900";

  return (
    <div className={`flex flex-col w-full h-full overflow-hidden ${bgMain}`}>
      <div className="flex-1 flex flex-col overflow-auto p-4 md:p-6">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { title: "Total Users", value: totalUsers },
            { title: "Average Age", value: averageAge },
            { title: "Visible Users", value: visibleUsers },
            { title: "Todos", value: `${totalTodos} (${completedTodos}/${pendingTodos})` },
          ].map((s, idx) => (
            <div key={idx} className={`${cardBg} p-4 rounded-xl shadow text-center`}>
              <h2 className="font-semibold text-lg md:text-xl">{s.title}</h2>
              <p className="text-2xl md:text-3xl font-bold">{s.value}</p>
            </div>
          ))}
        </div>

        {/* Search */}
        <div className="flex justify-end mb-4">
          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={`p-2 rounded w-full md:w-64 border ${inputBg}`}
          />
        </div>

        {/* Form */}
        <div className={`${cardBg} p-4 md:p-6 rounded-xl shadow mb-6`}>
          <h2 className="text-xl md:text-2xl font-semibold mb-4">{editIndex !== null ? "Edit User" : "Add User"}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} className={`p-2 rounded w-full border ${inputBg}`} />
            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className={`p-2 rounded w-full border ${inputBg}`} />
            <input type="number" placeholder="Age" value={age} onChange={(e) => setAge(e.target.value)} className={`p-2 rounded w-full border ${inputBg}`} />
            <button onClick={handleAddOrUpdateUser} className={`px-4 py-2 rounded w-full font-semibold ${btnPrimary}`}>
              {editIndex !== null ? "Update User" : "Add User"}
            </button>
          </div>
        </div>

        {/* Users Table */}
        <div className={`${cardBg} p-4 md:p-6 rounded-xl shadow overflow-x-auto`}>
          <table className="w-full table-auto border-collapse min-w-[500px] md:min-w-full">
            <thead className={tableHead}>
              <tr>
                <th className="border px-2 py-2 text-left">Name</th>
                <th className="border px-2 py-2 text-left">Email</th>
                <th className="border px-2 py-2 text-left">Age</th>
                <th className="border px-2 py-2 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center p-4">No users found</td>
                </tr>
              )}
              {filteredUsers.map((user, index) => (
                <tr key={index} className={theme === "dark" ? "hover:bg-gray-700" : "hover:bg-gray-50"}>
                  <td className="border px-2 py-2 truncate max-w-[150px]">{user.name}</td>
                  <td className="border px-2 py-2 truncate max-w-[200px]">{user.email}</td>
                  <td className="border px-2 py-2">{user.age}</td>
                  <td className="border px-2 py-2 flex flex-col sm:flex-row gap-2">
                    <button className={`px-2 py-1 rounded w-full sm:w-auto font-semibold ${btnEdit}`} onClick={() => handleEdit(index)}>Edit</button>
                    <button className={`px-2 py-1 rounded w-full sm:w-auto font-semibold ${btnDelete}`} onClick={() => handleDelete(index)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

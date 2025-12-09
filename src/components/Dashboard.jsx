import { useState, useEffect } from "react";
import { useRecoilState } from "recoil";
import { 
  usersState, 
  nameState, 
  emailState, 
  ageState, 
  editIndexState,
  sidebarOpenState
} from "../state/userState";

export default function Dashboard() {
  const [users, setUsers] = useRecoilState(usersState);
  const [name, setName] = useRecoilState(nameState);
  const [email, setEmail] = useRecoilState(emailState);
  const [age, setAge] = useRecoilState(ageState);
  const [editIndex, setEditIndex] = useRecoilState(editIndexState);
  const [sidebarOpen, setSidebarOpen] = useRecoilState(sidebarOpenState);

  useEffect(() => {
    const storedUsers = localStorage.getItem("users");
    if (storedUsers) setUsers(JSON.parse(storedUsers));
  }, []);

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  const handleAddOrUpdateUser = () => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedAge = age.toString().trim();

    if (!trimmedName || !trimmedEmail || !trimmedAge) {
      return alert("Please fill all fields");
    }
    if (!/^[A-Za-z\s]+$/.test(trimmedName)) {
      return alert("Name can only contain letters and spaces");
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      return alert("Invalid email address");
    }
    const ageNumber = Number(trimmedAge);
    if (!ageNumber || ageNumber <= 0) {
      return alert("Age must be a positive number");
    }

    const userData = { name: trimmedName, email: trimmedEmail, age: ageNumber };

    if (editIndex !== null) {
      const updatedUsers = [...users];
      updatedUsers[editIndex] = userData;
      setUsers(updatedUsers);
      setEditIndex(null);
    } else {
      setUsers([...users, userData]);
    }

    setName("");
    setEmail("");
    setAge("");
  };

  const handleEdit = (index) => {
    setName(users[index].name);
    setEmail(users[index].email);
    setAge(users[index].age);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    setUsers(users.filter((_, i) => i !== index));
  };

  const totalUsers = users.length;
  const averageAge =
    totalUsers === 0
      ? 0
      : (users.reduce((sum, u) => sum + Number(u.age), 0) / totalUsers).toFixed(
          1
        );

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-10 md:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`bg-gray-800 text-white w-64 flex-shrink-0 flex flex-col fixed z-20 h-full transform transition-transform duration-300 md:relative md:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-6 text-3xl font-bold border-b border-gray-700">
          Dashboard
        </div>
        <nav className="flex-1 p-4 space-y-3">
          <button className="block w-full text-left px-3 py-3 rounded hover:bg-gray-700 text-lg">
            Users
          </button>
          <button className="block w-full text-left px-3 py-3 rounded hover:bg-gray-700 text-lg">
            Settings
          </button>
        </nav>
        <div className="p-4 border-t border-gray-700 text-sm">&copy; 2025 MyApp</div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white p-6 shadow flex justify-between items-center">
          <h1 className="text-2xl font-bold">User Management</h1>
          <div className="text-lg">Welcome, Admin</div>
        </header>

        <main className="flex-1 overflow-auto p-6 md:p-10 space-y-8">
          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 w-full">
            <div className="bg-blue-500 text-white p-6 rounded-xl shadow-lg text-center">
              <h2 className="font-semibold text-lg md:text-xl">Total Users</h2>
              <p className="text-3xl md:text-4xl font-bold">{totalUsers}</p>
            </div>
            <div className="bg-green-500 text-white p-6 rounded-xl shadow-lg text-center">
              <h2 className="font-semibold text-lg md:text-xl">Average Age</h2>
              <p className="text-3xl md:text-4xl font-bold">{averageAge}</p>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-8 rounded-xl shadow-lg w-full">
            <h2 className="text-2xl font-semibold mb-6">
              {editIndex !== null ? "Edit User" : "Add User"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              <input
                className="border p-3 rounded-lg w-full text-lg"
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <input
                className="border p-3 rounded-lg w-full text-lg"
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <input
                className="border p-3 rounded-lg w-full text-lg"
                type="number"
                placeholder="Age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
              />
              <button
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 w-full text-lg font-semibold"
                onClick={handleAddOrUpdateUser}
              >
                {editIndex !== null ? "Update User" : "Add User"}
              </button>
            </div>
          </div>

          {/* Users Table */}
          <div className="bg-white p-6 rounded-xl shadow-lg overflow-x-auto w-full">
            <table className="w-full table-auto border-collapse border border-gray-300 min-w-[600px] md:min-w-full text-lg">
              <thead>
                <tr className="bg-gray-200">
                  <th className="border px-4 py-3 text-left">Name</th>
                  <th className="border px-4 py-3 text-left">Email</th>
                  <th className="border px-4 py-3 text-left">Age</th>
                  <th className="border px-4 py-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.length === 0 && (
                  <tr>
                    <td colSpan="4" className="text-center p-4">
                      No users added
                    </td>
                  </tr>
                )}
                {users.map((user, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="border px-4 py-3">{user.name}</td>
                    <td className="border px-4 py-3">{user.email}</td>
                    <td className="border px-4 py-3">{user.age}</td>
                    <td className="border px-4 py-3 flex flex-col sm:flex-row gap-3">
                      <button
                        className="bg-yellow-400 px-3 py-2 rounded hover:bg-yellow-500 w-full sm:w-auto font-semibold"
                        onClick={() => handleEdit(index)}
                      >
                        Edit
                      </button>
                      <button
                        className="bg-red-500 px-3 py-2 rounded text-white hover:bg-red-600 w-full sm:w-auto font-semibold"
                        onClick={() => handleDelete(index)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>

        <footer className="bg-white p-6 text-center shadow text-lg">
          &copy; 2025 MyApp. All rights reserved.
        </footer>
      </div>
    </div>
  );
}

import { useEffect, useMemo, useState } from "react";
import { useRecoilState } from "recoil";
import {
  usersState,
  nameState,
  emailState,
  ageState,
  editIndexState,
  sidebarOpenState,
} from "../state/userState";

export default function Dashboard() {
  const [users, setUsers] = useRecoilState(usersState);
  const [name, setName] = useRecoilState(nameState);
  const [email, setEmail] = useRecoilState(emailState);
  const [age, setAge] = useRecoilState(ageState);
  const [editIndex, setEditIndex] = useRecoilState(editIndexState);
  const [sidebarOpen, setSidebarOpen] = useRecoilState(sidebarOpenState);
  const [search, setSearch] = useState("");

  /* -------------------- LOCAL STORAGE -------------------- */
  useEffect(() => {
    const storedUsers = localStorage.getItem("users");
    if (storedUsers) setUsers(JSON.parse(storedUsers));
  }, [setUsers]);

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  /* -------------------- CRUD -------------------- */
  const handleAddOrUpdateUser = () => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedAge = age.toString().trim();

    if (!trimmedName || !trimmedEmail || !trimmedAge)
      return alert("Please fill all fields");

    if (!/^[A-Za-z\s]+$/.test(trimmedName))
      return alert("Name can only contain letters");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail))
      return alert("Invalid email");

    const ageNumber = Number(trimmedAge);
    if (!ageNumber || ageNumber <= 0)
      return alert("Age must be positive");

    const userData = { name: trimmedName, email: trimmedEmail, age: ageNumber };

    if (editIndex !== null) {
      const updated = [...users];
      updated[editIndex] = userData;
      setUsers(updated);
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
    if (editIndex === index) setEditIndex(null);
  };

  /* -------------------- MEMOIZED VALUES -------------------- */
  const filteredUsers = useMemo(() => {
    return users.filter((user) =>
      user.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [users, search]);

  const totalUsers = useMemo(() => users.length, [users]);

  const averageAge = useMemo(() => {
    if (users.length === 0) return 0;
    const sum = users.reduce((acc, u) => acc + Number(u.age), 0);
    return (sum / users.length).toFixed(1);
  }, [users]);

  const visibleUsers = filteredUsers.length;

  return (
    <>
      {/* -------------------- STATS -------------------- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 w-full">
        <div className="bg-blue-500 text-white p-6 rounded-xl text-center">
          <h2>Total Users</h2>
          <p className="text-3xl font-bold">{totalUsers}</p>
        </div>

        <div className="bg-green-500 text-white p-6 rounded-xl text-center">
          <h2>Average Age</h2>
          <p className="text-3xl font-bold">{averageAge}</p>
        </div>

        <div className="bg-purple-500 text-white p-6 rounded-xl text-center">
          <h2>Visible Users</h2>
          <p className="text-3xl font-bold">{visibleUsers}</p>
        </div>
      </div>

      {/* -------------------- SEARCH -------------------- */}
      <div className="bg-white p-4 rounded-xl shadow w-full mt-6">
        <input
          className="border p-3 rounded-lg w-full text-lg"
          placeholder="Search user by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* -------------------- FORM -------------------- */}
      <div className="bg-white p-8 rounded-xl shadow-lg w-full mt-6">
        <h2 className="text-2xl mb-4">
          {editIndex !== null ? "Edit User" : "Add User"}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          <input className="border p-3 rounded" placeholder="Name" value={name}
            onChange={(e) => setName(e.target.value)} />

          <input className="border p-3 rounded" placeholder="Email" value={email}
            onChange={(e) => setEmail(e.target.value)} />

          <input className="border p-3 rounded" placeholder="Age" value={age}
            onChange={(e) => setAge(e.target.value)} />

          <button className="bg-blue-600 text-white rounded"
            onClick={handleAddOrUpdateUser}>
            {editIndex !== null ? "Update" : "Add"}
          </button>
        </div>
      </div>

      {/* -------------------- TABLE -------------------- */}
      <div className="bg-white p-6 rounded-xl shadow-lg overflow-x-auto w-full mt-6">
        <table className="w-full table-auto border border-collapse border-gray-300 min-w-[600px] md:min-w-full text-lg">
          <thead className="bg-gray-200">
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
            {filteredUsers.map((u, i) => (
              <tr key={i} className="hover:bg-gray-50">
                <td className="border px-4 py-3">{u.name}</td>
                <td className="border px-4 py-3">{u.email}</td>
                <td className="border px-4 py-3">{u.age}</td>
                <td className="border px-4 py-3 flex flex-col sm:flex-row gap-3">
                  <button onClick={() => handleEdit(i)} className="bg-yellow-400 px-3 py-2 rounded hover:bg-yellow-500 w-full sm:w-auto font-semibold">Edit</button>
                  <button onClick={() => handleDelete(i)} className="bg-red-500 px-3 py-2 rounded text-white hover:bg-red-600 w-full sm:w-auto font-semibold">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

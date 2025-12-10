import { useRecoilState } from "recoil";
import { authState } from "./state/authState";
import { useState } from "react";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ProfileView from "./pages/ProfileView";
import ProfileEdit from "./pages/profileEdit";

export default function App() {
  const [auth, setAuth] = useRecoilState(authState);
  const [page, setPage] = useState("login"); 
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // ✅ If NOT logged in → show auth pages
  if (!auth.isLoggedIn) {
    return page === "login" ? (
      <Login setPage={setPage} />
    ) : (
      <Register setPage={setPage} />
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-gray-100">
      {/* ✅ Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ✅ Sidebar */}
      <aside
        className={`fixed md:static z-30 w-64 h-full bg-gray-800 text-white flex flex-col transform transition-transform duration-300
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        <div className="p-6 text-2xl font-bold border-b border-gray-700">
          Dashboard
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <button
            className="w-full text-left px-3 py-2 rounded hover:bg-gray-700"
            onClick={() => {
              setPage("dashboard");
              setSidebarOpen(false);
            }}
          >
            Users
          </button>

          <button
            className="w-full text-left px-3 py-2 rounded hover:bg-gray-700"
            onClick={() => {
              setPage("view-profile");
              setSidebarOpen(false);
            }}
          >
            View Profile
          </button>

          <button
            className="w-full text-left px-3 py-2 rounded hover:bg-gray-700"
            onClick={() => {
              setPage("edit-profile");
              setSidebarOpen(false);
            }}
          >
            Edit Profile
          </button>

          <button
            className="w-full text-left px-3 py-2 rounded hover:bg-red-600 mt-4"
            onClick={() => {
              setAuth({ isLoggedIn: false, user: null });
              setPage("login");
            }}
          >
            Logout
          </button>
        </nav>
      </aside>

      {/* ✅ Main layout */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* ✅ Header */}
        <header className="bg-white shadow p-4 flex items-center justify-between">
          <button
            className="md:hidden text-2xl"
            onClick={() => setSidebarOpen(true)}
          >
            ☰
          </button>

          <h1 className="text-xl font-bold capitalize">{page.replace("-", " ")}</h1>

          <div className="text-sm text-gray-600">
            {auth.user}
          </div>
        </header>

        {/* ✅ Page Content */}
        <main className="flex-1 overflow-auto p-4 md:p-6">
          {page === "dashboard" && <Dashboard />}
          {page === "view-profile" && <ProfileView />}
          {page === "edit-profile" && <ProfileEdit />}
        </main>
      </div>
    </div>
  );
}

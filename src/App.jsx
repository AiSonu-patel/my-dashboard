import { useRecoilState } from "recoil";
import { useState, useContext } from "react";
import { authState } from "./state/authState";
import { ProductProvider } from "./context/ProductContext";
import { ThemeProvider, ThemeContext } from "./context/ThemeContext";
import { TodoProvider } from "./context/TodoContext";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ProfileView from "./pages/ProfileView";
import ProfileEdit from "./pages/ProfileEdit";
import ProductsPage from "./pages/ProductsPage";
import TodoPage from "./pages/TodoPage";

export default function App() {
  const [auth, setAuth] = useRecoilState(authState);
  const [page, setPage] = useState("login");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <ThemeProvider>
      <TodoProvider>
        <ProductProvider>
          <ThemedApp
            auth={auth}
            setAuth={setAuth}
            page={page}
            setPage={setPage}
            sidebarOpen={sidebarOpen}
            setSidebarOpen={setSidebarOpen}
          />
        </ProductProvider>
      </TodoProvider>
    </ThemeProvider>
  );
}

function ThemedApp({ auth, setAuth, page, setPage, sidebarOpen, setSidebarOpen }) {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { colors } = useContext(ThemeContext);

  // Show login/register if not logged in
  if (!auth.isLoggedIn) {
    return page === "login" ? <Login setPage={setPage} /> : <Register setPage={setPage} />;
  }

  return (
    <div
      className="flex h-screen overflow-hidden"
      style={{ backgroundColor: theme === "dark" ? "#1F2937" : "#bec6d4" }}
    >
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:static z-30 w-64 h-full flex flex-col transform transition-transform duration-300
          ${theme === "dark" ? "bg-gray-800 text-white" : "bg-white text-gray-900"}
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        <div
          className={`p-6 text-2xl font-bold border-b ${
            theme === "dark" ? "border-gray-700" : "border-gray-300"
          }`}
        >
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
            className="w-full text-left px-3 py-2 rounded hover:bg-gray-700"
            onClick={() => {
              setPage("todos");
              setSidebarOpen(false);
            }}
          >
            Todos
          </button>
          <button
            className="w-full text-left px-3 py-2 rounded hover:bg-gray-700"
            onClick={() => {
              setPage("products");
              setSidebarOpen(false);
            }}
          >
            Products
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

      {/* Main content */}
      <div className={`flex-1 flex flex-col overflow-hidden ${
            theme === "dark" ? "bg-gray-900 text-white" : "bg-white text-gray-900"
          }`}>
        {/* Header */}
        <header
          className="flex items-center justify-between p-4 "
        >
          <button className="md:hidden text-2xl" onClick={() => setSidebarOpen(true)}>
            ☰
          </button>
          <h1 className="text-xl font-bold capitalize">{page.replace("-", " ")}</h1>
          <div className="flex items-center gap-4">
            <div className="text-sm text-gray-600">{auth.user}</div>
            <button
              className="px-2 py-1 border rounded text-sm hover:bg-gray-200"
              onClick={toggleTheme}
            >
              Toggle Theme
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto p-4 md:p-6">
          {page === "dashboard" && <Dashboard />}
          {page === "view-profile" && <ProfileView />}
          {page === "edit-profile" && <ProfileEdit />}
          {page === "products" && <ProductsPage />}
          {page === "todos" && <TodoPage />}
        </main>
      </div>
    </div>
  );
}

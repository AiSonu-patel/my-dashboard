import { useContext, useState } from "react";
import { TodoContext } from "../context/TodoContext";
import { ThemeContext } from "../context/ThemeContext";

export default function TodoPage() {
  const { todos, addTodo, toggleTodo, deleteTodo, editTodo } =
    useContext(TodoContext);
  const { theme } = useContext(ThemeContext);

  const [newTodo, setNewTodo] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const handleAdd = () => {
    if (newTodo.trim() === "") return;
    addTodo(newTodo.trim());
    setNewTodo("");
  };

  const handleEditSave = (id) => {
    if (editText.trim() === "") return;
    editTodo(id, editText.trim());
    setEditingId(null);
    setEditText("");
  };

  /* THEME STYLES */
  const pageBg =
    theme === "dark"
      ? "bg-gray-900 text-white"
      : "bg-gray-100 text-gray-900";

  const card =
    theme === "dark"
      ? "bg-gray-800 border-gray-700"
      : "bg-white border-gray-300";

  const input =
    theme === "dark"
      ? "p-2 rounded border border-gray-600 bg-gray-800 text-white focus:ring focus:ring-indigo-500"
      : "p-2 rounded border border-gray-400 bg-white focus:ring focus:ring-indigo-300";

  const todoText = (completed) =>
    completed
      ? theme === "dark"
        ? "line-through text-gray-500"
        : "line-through text-gray-400"
      : "";

  return (
    <div className={`p-6 md:p-8 min-h-screen ${pageBg}`}>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl md:text-3xl font-bold">Todo App</h1>
      </div>

      {/* Add Todo */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Add new todo"
          className={`${input} flex-1`}
        />

        <button
          onClick={handleAdd}
          className="px-4 py-2 rounded bg-green-500 hover:bg-green-600 text-white font-semibold"
        >
          Add
        </button>
      </div>

      {/* Todo List */}
      <div className="space-y-2">
        {todos.length === 0 && (
          <p className="text-center text-gray-400">No todos yet.</p>
        )}

        {todos.map((todo) => (
          <div
            key={todo.id}
            className={`flex items-center justify-between p-3 rounded shadow border ${card}`}
          >
            {/* Todo Text */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
                className="w-5 h-5 accent-indigo-500"
              />

              {editingId === todo.id ? (
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className={`p-1 border-b ${
                    theme === "dark" ? "bg-gray-700 border-gray-500 text-white" : "bg-white border-gray-400"
                  } focus:outline-none`}
                />
              ) : (
                <span className={`select-none ${todoText(todo.completed)}`}>
                  {todo.text}
                </span>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {editingId === todo.id ? (
                <button
                  onClick={() => handleEditSave(todo.id)}
                  className="px-2 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded"
                >
                  Save
                </button>
              ) : (
                <button
                  onClick={() => {
                    setEditingId(todo.id);
                    setEditText(todo.text);
                  }}
                  className="px-2 py-1 bg-yellow-400 hover:bg-yellow-500 text-white rounded"
                >
                  Edit
                </button>
              )}

              <button
                onClick={() => deleteTodo(todo.id)}
                className="px-2 py-1 bg-red-500 hover:bg-red-600 text-white rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// src/context/TodoContext.jsx
import { createContext, useReducer, useEffect } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

// create context
export const TodoContext = createContext();

// action constants
const ACTIONS = {
  ADD: "ADD",
  TOGGLE: "TOGGLE",
  DELETE: "DELETE",
  EDIT: "EDIT",
};

// Reducer Function
function todoReducer(state, action) {
  switch (action.type) {
    case ACTIONS.ADD:
      // append new todo (array)
      return [...state, action.payload];
    case ACTIONS.TOGGLE:
      return state.map((todo) =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo
      );
    case ACTIONS.DELETE:
      return state.filter((todo) => todo.id !== action.payload);
    case ACTIONS.EDIT:
      return state.map((todo) =>
        todo.id === action.payload.id
          ? { ...todo, text: action.payload.text }
          : todo
      );
    default:
      return state;
  }
}

// Named export, Provide component
export function TodoProvider({ children }) {
  // initial state
  const [storedTodos, setStoredTodos] = useLocalStorage("todos", []);
  // initial reducer
  const [todos, dispatch] = useReducer(todoReducer, storedTodos || []);

  useEffect(() => {
    setStoredTodos(todos);
  }, [todos, setStoredTodos]);
  
  const addTodo = (text) => {
    const newTodo = { id: Date.now(), text, completed: false };
    dispatch({ type: ACTIONS.ADD, payload: newTodo });
  };

  const toggleTodo = (id) => dispatch({ type: ACTIONS.TOGGLE, payload: id });
  const deleteTodo = (id) => dispatch({ type: ACTIONS.DELETE, payload: id });
  const editTodo = (id, text) => dispatch({ type: ACTIONS.EDIT, payload: { id, text } });

  return (
    <TodoContext.Provider value={{ todos, addTodo, toggleTodo, deleteTodo, editTodo }}>
      {children}
    </TodoContext.Provider>
  );
}

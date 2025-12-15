import { useState } from "react";

// create custom hook, (start with use)
// key -> name in localStorage
// initialValue -> default value
function useLocalStorage(key, initialValue) {
  // initializing state from localStorage (run one, not every render)
  const [storedValue, setStoredValue] = useState(() => {
    try {
      // reading from localStorage
      const item = localStorage.getItem(key);
      // convert string -> JavaScript value
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.log(error);
      return initialValue;
    }
  });

  // updating state & localStorage
  const setValue = (value) => {
    try {
      setStoredValue(value);        // JSON.stringify converts data → string
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.log(error);
    }
  };

  return [storedValue, setValue];
}

export default useLocalStorage;

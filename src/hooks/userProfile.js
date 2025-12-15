import { useProfileContext } from "../context/ProfileContext";

// create custom hook, 
export const useProfile = () => {
  // return context value
  const context = useProfileContext();

  if (!context) {
    throw new Error("useProfile must be used within a ProfileProvider");
  }

  return context;
  
};

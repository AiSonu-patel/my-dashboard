import { createContext, useContext, useEffect, useState } from "react";

// creating the context object
const ProfileContext = createContext();

// components profile data      children represent nested component
export const ProfileProvider = ({ children }) => {
  // profile state
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    avatar: ""
  });

  // Load profile from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("profile");
    if (saved) setProfile(JSON.parse(saved));
  }, []);

  // Save profile to localStorage
  useEffect(() => {
    localStorage.setItem("profile", JSON.stringify(profile));
  }, [profile]); // Runs whenever profile changes

  // Updating profile
  const updateProfile = (data) => {
    setProfile(prev => ({ ...prev, ...data }));
  };

  return (
    <ProfileContext.Provider value={{ profile, updateProfile }}>
      {children}
    </ProfileContext.Provider>
  );
};

export const useProfileContext = () => useContext(ProfileContext);

import { atom } from "recoil";

// defines two Recoil atoms:
export const authState = atom({
  key: "authState", // Unique identifier across the app
  default: { isLoggedIn: false, user: null }, // Initial value of the atom
});

export const otpState = atom({
  key: "otpState",
  default: null,
});

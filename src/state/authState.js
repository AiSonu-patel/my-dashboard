import { atom } from "recoil";

export const authState = atom({
  key: "authState",
  default: { isLoggedIn: false, user: null },
});

export const otpState = atom({
  key: "otpState",
  default: null,
});

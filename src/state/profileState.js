import { atom } from "recoil";

export const profileState = atom({
  key: "profileState",
  default: {
    name: "",
    email: "",
    phone: "",
    address: "",
    avatar: null, // store image URL or base64
  },
});

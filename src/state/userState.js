import { atom } from "recoil";

export const usersState = atom({
    key: "usersState",
    default: [],
});

export const nameState = atom({
    key: "nameState",
    default: "",
});

export const emailState = atom({
    key: "emailState",
    default: "",
});

export const ageState = atom({
    key: "ageState",
    default: ""
});

export const editIndexState = atom({
    key: "editIndexState",
    default: null,
});

export const sidebarOpenState = atom({
    key: "sidebarOpenState",
    default: false
});
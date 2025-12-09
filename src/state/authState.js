import { atom } from "recoil";

export const phoneState = atom({
    key: "phoneState",
    default: "",
});

export const otpState = atom({
    key: "otpState",
    default: "",
});

export const generatedOtpState = atom({
    key: "generatedOtpState",
    default: null,
});

export const isLoggedInState = atom({
    key: "isLoggedInState",
    default: false
});

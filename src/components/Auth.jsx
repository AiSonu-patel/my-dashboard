import { useState } from "react"
import { useRecoilState } from "recoil";
import {
    phoneState,
    otpState,
    generatedOtpState,
    isLoggedInState,
} from "../state/authState";


export default function Auth() {
    const[phone, setPhone] = useRecoilState(phoneState);
    const[otp, setOtp] = useRecoilState(otpState);
    const[generatedOtp, setGeneratedOtp] = useRecoilState(generatedOtpState);
    const [isLoggedIn, setIsLoggedIn] = useRecoilState(isLoggedInState);
    const[step, setStep] = useState(1);

    const handleSendOtp = () => {
        if(!/^\d{10}$/.test(phone))
        {
            return alert("Enter a valid 10-digit phone number");
        }
        const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
        console.log("Your OTP is:", newOtp);
        setGeneratedOtp(newOtp);
        setStep(2);
    };

    const handleVerifyOtp = () => {
        if(otp === generatedOtp)
        {
            setIsLoggedIn(true);
            alert("Login Successfully!");
        }
        else
        {
            alert("Invalid OTP. Try again!");
        }
    };

    if(isLoggedIn)
    {
        return <div className="p-6 text-xl">You are logged in!</div>
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
            <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl w-full max-w-md">
                <h1 className="text-2xl md:text-3xl font-bold mb-6 text-center">
                    {step === 1 ? "Login With Phone" : "Enter OTP"}
                </h1>
                {step === 1 && (
                <>
                    <input 
                    type="tel" 
                    placeholder="Enter phone number" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full border rounded-lg p-3 mb-4 text-lg focus:outline-none focus:right-2 focus:ring-blue-500"></input>
                    <button 
                    onClick={handleSendOtp}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 mb-4 rounded-lg text-lg font-semibold">
                        Send OTP
                    </button>
                </>
                )}
                {step === 2 && (
                <>
                    <input type="number" 
                    placeholder="Enter OTP" 
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="w-full border rounded-lg p-3 mb-4 text-lg focus:outline-none focus:right-2 focus:ring-green-500"></input>
                    <button 
                    onClick={handleVerifyOtp}
                    className="w-full bg-green-600 hover:bg-green-700 text-white p-3 rounded-lg text-lg font-semibold">
                        Verify OTP
                    </button>
                    <button 
                    onClick={() => setStep(1)}
                    className="w-full mt-3 text-gray-600 hover:underline text-center">
                        Change Phone Number
                    </button>
                </>
                )}
            </div>
        </div>
    )
}
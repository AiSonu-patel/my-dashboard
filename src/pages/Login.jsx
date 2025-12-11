import { useRecoilState } from "recoil";
import { authState } from "../state/authState";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useState } from "react";

const loginSchema = Yup.object({
  email: Yup.string().email("Invalid email").required("Email is required"),
});

export default function Login({ setPage }) {
  const [auth, setAuth] = useRecoilState(authState);
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");

  const sendOtp = (email) => {
    const generatedOtp = Math.floor(100000 + Math.random() * 900000);
    console.log(`OTP for ${email}: ${generatedOtp}`);
    setOtp(generatedOtp.toString());
    setOtpSent(true);
  };

  const verifyOtp = (enteredOtp) => {
    if (enteredOtp === otp) {
      setAuth({ isLoggedIn: true, user: "User" });
      alert("Login successful!");
    } else {
      alert("Invalid OTP");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 px-4">
      {!otpSent ? (
        <Formik
          initialValues={{ email: "" }}
          validationSchema={loginSchema}
          onSubmit={(values) => sendOtp(values.email)}
        >
          <Form className="bg-white p-6 rounded-lg shadow-md w-full max-w-md space-y-4">
            <h2 className="text-2xl font-bold text-center">Login</h2>
            <div>
              <label className="block mb-1">Email</label>
              <Field
                name="email"
                type="email"
                className="border p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <ErrorMessage
                name="email"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded w-full hover:bg-blue-700 transition-colors"
            >
              Send OTP
            </button>
            <p className="text-center text-sm">
              Don't have an account?{" "}
              <span
                className="text-blue-600 cursor-pointer hover:underline"
                onClick={() => setPage("register")}
              >
                Register
              </span>
            </p>
          </Form>
        </Formik>
      ) : (
        <Formik
          initialValues={{ otpInput: "" }}
          onSubmit={(values) => verifyOtp(values.otpInput)}
        >
          <Form className="bg-white p-6 rounded-lg shadow-md w-full max-w-md space-y-4">
            <h2 className="text-2xl font-bold text-center">Enter OTP</h2>
            <div>
              <Field
                name="otpInput"
                type="text"
                placeholder="Enter OTP"
                className="border p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <button
              type="submit"
              className="bg-green-600 text-white px-4 py-2 rounded w-full hover:bg-green-700 transition-colors"
            >
              Verify OTP
            </button>
          </Form>
        </Formik>
      )}
    </div>
  );
}

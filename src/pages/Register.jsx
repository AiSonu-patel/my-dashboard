import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const registerSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
});

export default function Register({ setPage }) {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 px-4">
      <Formik
        initialValues={{ name: "", email: "" }}
        validationSchema={registerSchema}
        onSubmit={(values) => {
          console.log("Registered user:", values);
          alert("Registered successfully! Please login.");
          setPage("login");
        }}
      >
        <Form className="bg-white p-6 rounded-lg shadow-md w-full max-w-md space-y-4">
          <h2 className="text-2xl font-bold text-center">Register</h2>
          <div>
            <label className="block mb-1">Name</label>
            <Field
              name="name"
              type="text"
              className="border p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <ErrorMessage
              name="name"
              component="div"
              className="text-red-500 text-sm mt-1"
            />
          </div>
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
            Register
          </button>
          <p className="text-center text-sm">
            Already have an account?{" "}
            <span
              className="text-blue-600 cursor-pointer hover:underline"
              onClick={() => setPage("login")}
            >
              Login
            </span>
          </p>
        </Form>
      </Formik>
    </div>
  );
}

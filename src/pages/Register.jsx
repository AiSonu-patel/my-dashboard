import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const registerSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
});

export default function Register({ setPage }) {
  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <Formik
        initialValues={{ name: "", email: "" }}
        validationSchema={registerSchema}
        onSubmit={(values) => {
          console.log("Registered user:", values);
          alert("Registered successfully! Please login.");
          setPage("login");
        }}
      >
        <Form className="bg-white p-6 rounded shadow w-96 space-y-4">
          <h2 className="text-2xl font-bold">Register</h2>
          <div>
            <label>Name</label>
            <Field
              name="name"
              type="text"
              className="border p-2 w-full rounded"
            />
            <ErrorMessage
              name="name"
              component="div"
              className="text-red-500 text-sm"
            />
          </div>
          <div>
            <label>Email</label>
            <Field
              name="email"
              type="email"
              className="border p-2 w-full rounded"
            />
            <ErrorMessage
              name="email"
              component="div"
              className="text-red-500 text-sm"
            />
          </div>
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Register
          </button>
          <p>
            Already have an account?{" "}
            <span
              className="text-blue-600 cursor-pointer"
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

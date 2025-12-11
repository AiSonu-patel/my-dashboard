import { useRecoilState } from "recoil";
import {
  usersState,
  nameState,
  emailState,
  ageState,
  editIndexState
} from "../state/userState";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function UserForm() {
  const { theme } = useContext(ThemeContext);
  const isDark = theme === "dark";

  const [users, setUsers] = useRecoilState(usersState);
  const [name, setName] = useRecoilState(nameState);
  const [email, setEmail] = useRecoilState(emailState);
  const [age, setAge] = useRecoilState(ageState);
  const [editIndex, setEditIndex] = useRecoilState(editIndexState);

  const initialValues = { name, email, age };

  const validationSchema = Yup.object({
    name: Yup.string()
      .matches(/^[A-Za-z\s]+$/, "Name can only contain letters")
      .required("Required"),
    email: Yup.string().email("Invalid email").required("Required"),
    age: Yup.number().positive("Must be positive").required("Required"),
  });

  const handleSubmit = (values, { resetForm }) => {
    const userData = {
      name: values.name,
      email: values.email,
      age: Number(values.age),
    };

    if (editIndex !== null) {
      const updated = [...users];
      updated[editIndex] = userData;
      setUsers(updated);
      setEditIndex(null);
    } else {
      setUsers([...users, userData]);
    }

    resetForm();
    setName("");
    setEmail("");
    setAge("");
  };

  return (
    <div
      className={`
        p-6 rounded-xl shadow-lg w-full
        ${isDark ? "bg-gray-800 text-white" : "bg-white text-gray-900"}
      `}
    >
      <h2 className="text-2xl font-semibold mb-4">
        {editIndex !== null ? "Edit User" : "Add User"}
      </h2>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
        enableReinitialize
      >
        <Form className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          
          {/* Name */}
          <div>
            <Field
              name="name"
              placeholder="Name"
              className={`border p-2 w-full rounded-lg 
                ${isDark ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300"}
              `}
            />
            <ErrorMessage
              name="name"
              component="div"
              className="text-red-400 text-sm"
            />
          </div>

          {/* Email */}
          <div>
            <Field
              name="email"
              type="email"
              placeholder="Email"
              className={`border p-2 w-full rounded-lg 
                ${isDark ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300"}
              `}
            />
            <ErrorMessage
              name="email"
              component="div"
              className="text-red-400 text-sm"
            />
          </div>

          {/* Age */}
          <div>
            <Field
              name="age"
              type="number"
              placeholder="Age"
              className={`border p-2 w-full rounded-lg 
                ${isDark ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300"}
              `}
            />
            <ErrorMessage
              name="age"
              component="div"
              className="text-red-400 text-sm"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="
              bg-blue-600 text-white px-4 py-2 rounded-lg 
              hover:bg-blue-700 font-semibold
            "
          >
            {editIndex !== null ? "Update User" : "Add User"}
          </button>
        </Form>
      </Formik>
    </div>
  );
}

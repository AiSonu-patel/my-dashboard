import { useRecoilState } from "recoil";
import { usersState, nameState, emailState, ageState, editIndexState } from "../state/userState";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

export default function UserForm() {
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
    const userData = { name: values.name, email: values.email, age: Number(values.age) };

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
    <div className="bg-white p-6 rounded-xl shadow-lg w-full">
      <h2 className="text-2xl font-semibold mb-4">{editIndex !== null ? "Edit User" : "Add User"}</h2>
      <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit} enableReinitialize>
        <Form className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <Field name="name" placeholder="Name" className="border p-2 w-full rounded-lg" />
            <ErrorMessage name="name" component="div" className="text-red-500 text-sm" />
          </div>
          <div>
            <Field name="email" type="email" placeholder="Email" className="border p-2 w-full rounded-lg" />
            <ErrorMessage name="email" component="div" className="text-red-500 text-sm" />
          </div>
          <div>
            <Field name="age" type="number" placeholder="Age" className="border p-2 w-full rounded-lg" />
            <ErrorMessage name="age" component="div" className="text-red-500 text-sm" />
          </div>
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
            {editIndex !== null ? "Update User" : "Add User"}
          </button>
        </Form>
      </Formik>
    </div>
  );
}

import { useRecoilState } from "recoil";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { profileState } from "../state/profileState";
import { useState } from "react";

const validationSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  phone: Yup.string()
    .matches(/^\d{10}$/, "Phone must be 10 digits")
    .required("Phone is required"),
  address: Yup.string().required("Address is required"),
});

export default function ProfileEdit() {
  const [profile, setProfile] = useRecoilState(profileState);
  const [avatarPreview, setAvatarPreview] = useState(profile.avatar);

  const handleSubmit = (values, { setSubmitting }) => {
    const formData = new FormData();
    formData.append("name", values.name);
    formData.append("email", values.email);
    formData.append("phone", values.phone);
    formData.append("address", values.address);
    if (values.avatar) formData.append("avatar", values.avatar);

    // Simulate API save
    const reader = new FileReader();
    if (values.avatar) {
      reader.onloadend = () => {
        setProfile({ ...values, avatar: reader.result });
      };
      reader.readAsDataURL(values.avatar);
    } else {
      setProfile({ ...values, avatar: profile.avatar });
    }

    setSubmitting(false);
    alert("Profile updated successfully!");
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Edit Profile</h2>
      <Formik
        initialValues={{
          name: profile.name,
          email: profile.email,
          phone: profile.phone,
          address: profile.address,
          avatar: null,
        }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ setFieldValue, isSubmitting }) => (
          <Form className="space-y-4">
            <div>
              <label className="block font-semibold mb-1">Name</label>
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
              <label className="block font-semibold mb-1">Email</label>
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

            <div>
              <label className="block font-semibold mb-1">Phone</label>
              <Field
                name="phone"
                type="text"
                className="border p-2 w-full rounded"
              />
              <ErrorMessage
                name="phone"
                component="div"
                className="text-red-500 text-sm"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Address</label>
              <Field
                name="address"
                as="textarea"
                className="border p-2 w-full rounded"
              />
              <ErrorMessage
                name="address"
                component="div"
                className="text-red-500 text-sm"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Profile Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  setFieldValue("avatar", e.target.files[0]);
                  if (e.target.files[0]) {
                    setAvatarPreview(URL.createObjectURL(e.target.files[0]));
                  }
                }}
                className="border p-2 w-full rounded"
              />
              {avatarPreview && (
                <img
                  src={avatarPreview}
                  alt="avatar"
                  className="w-24 h-24 rounded-full mt-2"
                />
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Save Profile
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
}

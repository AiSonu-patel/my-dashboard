import { useRecoilState } from "recoil";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { profileState } from "../state/profileState";
import { useState, useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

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
  const { theme } = useContext(ThemeContext);

  // THEME CLASSES
  const card =
    theme === "dark"
      ? "bg-gray-800 text-white border border-gray-700 shadow"
      : "bg-white text-gray-900 shadow";

  const input =
    theme === "dark"
      ? "border border-gray-600 bg-gray-700 text-white rounded p-2 w-full"
      : "border bg-white rounded p-2 w-full";

  const label = theme === "dark" ? "font-semibold mb-1 text-gray-200" : "font-semibold mb-1";

  const errorText = "text-red-400 text-sm";

  const buttonPrimary =
    theme === "dark"
      ? "bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      : "bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700";

  const imageRing = theme === "dark" ? "ring-gray-600" : "ring-gray-300";

  const pageBg =
    theme === "dark"
      ? "bg-gray-900 text-white"
      : "bg-gray-100 text-gray-900";

  const handleSubmit = (values, { setSubmitting }) => {
    const reader = new FileReader(); // browser api to read file
    if (values.avatar) {
      reader.onloadend = () => { //reader.onloadend triggers after the file is fully read
        setProfile({ ...values, avatar: reader.result }); // reader.result contains Base64 string of the image
      };
      reader.readAsDataURL(values.avatar); // Base64 string (method)
    } else {
      setProfile({ ...values, avatar: profile.avatar }); //setProfile updates the profile state
    }

    setSubmitting(false);
    alert("Profile updated successfully!");
  };

  return (
    <div className={`max-w-xl mx-auto p-6 rounded ${card}`}>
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

            {/* NAME */}
            <div>
              <label className={label}>Name</label>
              <Field name="name" type="text" className={input} />
              <ErrorMessage name="name" component="div" className={errorText} />
            </div>

            {/* EMAIL */}
            <div>
              <label className={label}>Email</label>
              <Field name="email" type="email" className={input} />
              <ErrorMessage name="email" component="div" className={errorText} />
            </div>

            {/* PHONE */}
            <div>
              <label className={label}>Phone</label>
              <Field name="phone" type="text" className={input} />
              <ErrorMessage name="phone" component="div" className={errorText} />
            </div>

            {/* ADDRESS */}
            <div>
              <label className={label}>Address</label>
              <Field name="address" as="textarea" className={input} />
              <ErrorMessage name="address" component="div" className={errorText} />
            </div>

            {/* AVATAR UPLOAD */}
            <div>
              <label className={label}>Profile Image</label>
              <input
                type="file"
                accept="image/*"
                className={input}
                onChange={(e) => {
                  setFieldValue("avatar", e.target.files[0]);
                  if (e.target.files[0]) {
                    setAvatarPreview(URL.createObjectURL(e.target.files[0]));
                  }
                }}
              />
              {avatarPreview && (
                <img
                  src={avatarPreview}
                  alt="avatar"
                  className={`w-24 h-24 rounded-full mt-2 ring-2 ${imageRing}`}
                />
              )}
            </div>

            {/* BUTTON */}
            <button type="submit" className={buttonPrimary} disabled={isSubmitting}>
              Save Profile
            </button>

          </Form>
        )}
      </Formik>
    </div>
  );
}


import { useState, useEffect } from "react";

const Form = ({ setUsersData, updateUserData, editIndex }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    url: "",
  });

  useEffect(() => {
    if (updateUserData) {
      setFormData(updateUserData);
    }
  }, [updateUserData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editIndex !== null) {
      setUsersData((prev) => {
        const updatedUsers = [...prev];
        updatedUsers[editIndex] = formData;
        return updatedUsers;
      });
    } else {
      setUsersData((prev) => [...prev, formData]);
    }

    setFormData({
      name: "",
      email: "",
      url: "",
    });
  };

  return (
    <div className="bg-gray-50 border border-gray-300 p-6 rounded-2xl shadow-md flex flex-col gap-4">
      <h1 className="text-3xl font-bold text-black mb-2">
        User Registration
      </h1>
      <p className="text-gray-500 mb-6">
        Add and manage your users
      </p>

      <form
        onSubmit={handleSubmit}
        className="bg-gray-100 border-2 border-black p-6 rounded-2xl shadow-sm flex flex-col gap-4"
      >
        <input
          value={formData.name}
          name="name"
          onChange={handleChange}
          className="w-full p-3 rounded-lg bg-white border border-gray-300 text-black outline-none focus:border-blue-500"
          type="text"
          placeholder="Enter your name"
          required
        />

        <input
          value={formData.email}
          name="email"
          onChange={handleChange}
          className="w-full p-3 rounded-lg bg-white border border-gray-300 text-black outline-none focus:border-blue-500"
          type="email"
          placeholder="Enter your email"
          required
        />

        <input
          value={formData.url}
          name="url"
          onChange={handleChange}
          className="w-full p-3 rounded-lg bg-white border border-gray-300 text-black outline-none focus:border-blue-500"
          type="url"
          placeholder="Enter image URL"
          required
        />

        <button className="w-full p-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition cursor-pointer">
         {editIndex === null && "Create User"}
         {editIndex !== null && "Update User"}
        </button>
      </form>
    </div>
  );
};

export default Form;

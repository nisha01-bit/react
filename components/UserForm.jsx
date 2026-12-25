import React from "react";
import { useEffect, useState } from "react";

function UserForm({
  setUserCard,
  updateCard,
  setUpdateCard,
  editInd,
  setEditInd,
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    url: "",
  });
  //console.log(formData);

  useEffect(() => {
    if (updateCard) {
      setFormData({ ...updateCard });
    }
    //setFormData({ ...updateCard });
  }, [updateCard]);

  const handleChange = (e) => {
    let { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const createUser = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.url) {
      alert("all delails are reqiure!");
      return;
    }

    if (editInd !== null) {
      setUserCard((prev) => {
        return prev.map((val, ind) => {
          return ind === editInd ? formData : val;
        });
      });
    } else {
      setUserCard((prev) => [...prev, formData]);
    }

    setFormData({
      name: "",
      email: "",
      url: "",
    });

    setEditInd(null);
  };

  return (
    <div className="pt-4 flex justify-center items-center">
      <form
        className="w-96 bg-[#FFF8EF] p-8 rounded-3xl shadow-xl flex flex-col gap-4"
        onSubmit={createUser}
      >
        <h2 className="text-3xl font-semibold text-[#6B4423] text-center">
          Create Account
        </h2>

        <input
          onChange={handleChange}
          value={formData.name}
          name="name"
          type="text"
          placeholder="Enter your name"
          required
          className="bg-[#F5EBDD] border border-[#D4BFA6] p-3 rounded-xl outline-none focus:ring-2 focus:ring-[#A67B5B]"
        />

        <input
          onChange={handleChange}
          value={formData.email}
          name="email"
          type="email"
          placeholder="Enter your email"
          required
          className="bg-[#F5EBDD] border border-[#D4BFA6] p-3 rounded-xl outline-none focus:ring-2 focus:ring-[#A67B5B]"
        />

        <input
          onChange={handleChange}
          value={formData.url}
          name="url"
          type="url"
          placeholder="Enter your image URL"
          required
          className="bg-[#F5EBDD] border border-[#D4BFA6] p-3 rounded-xl outline-none focus:ring-2 focus:ring-[#A67B5B]"
        />

        <button
          type="submit"
          className="bg-[#6B4423] hover:bg-[#8B5E3C] text-white py-3 rounded-xl transition duration-300"
        >
          Create User
        </button>
      </form>
    </div>
  );
}

export default UserForm;

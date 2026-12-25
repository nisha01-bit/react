import React from "react";

function UserCard({ val, index, deleteCard, updateUserCard }) {
  return (
    <div className="w-72 bg-[#FFF8EF] p-5 rounded-2xl shadow-lg border border-[#D4BFA6] flex flex-col items-center gap-3">
      {/* Profile Image */}
      <img
        src={val.url}
        alt="User"
        className="w-55 h-40 rounded object-cover border-2 border-[#E8DCCB] shadow-md"
      />

      {/* User Details */}
      <div className="w-full bg-[#F5EBDD] p-4 rounded-xl space-y-3">
        <h3 className="text-[#6B4423] font-semibold">
          Name: <span className="text-[#8B735E] font-normal">{val.name}</span>
        </h3>

        <h3 className="text-[#6B4423] font-semibold break-all">
          Email:
          <span className="text-[#8B735E] font-normal">{val.email}</span>
        </h3>
      </div>

      {/* Buttons */}
      <div className="flex w-full gap-3">
        <button
          className="flex-1 bg-[#A67B5B] hover:bg-[#8B5E3C] text-white py-2 rounded-lg transition duration-300"
          onClick={() => updateUserCard(index)}
        >
          Edit
        </button>

        <button
          className="flex-1 bg-[#6B4423] hover:bg-[#4B2E18] text-white py-2 rounded-lg transition duration-300"
          onClick={() => deleteCard(index)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default UserCard;

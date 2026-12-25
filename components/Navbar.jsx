import React from "react";

function Navbar() {
  return (
    <nav className="w-full bg-[#FFF8EF] border-b border-[#D4BFA6] px-8 py-4 flex justify-between items-center shadow-sm">
      <h1 className="text-2xl font-bold text-[#6B4423] tracking-wide">
        UserSpace<span className="text-[#A67B5B]">.</span>
      </h1>

      <div className="flex items-center gap-8 text-[#6B4423] font-medium">
        <a href="#" className="hover:text-[#A67B5B] transition">
          Home
        </a>

        <a href="#users" className="hover:text-[#A67B5B] transition">
          Users
        </a>

        <a href="#create" className="hover:text-[#A67B5B] transition">
          Create User
        </a>
      </div>

      <button className="bg-[#6B4423] text-white px-5 py-2 rounded-full hover:bg-[#8B5E3C] transition">
        Get Started
      </button>
    </nav>
  );
}

export default Navbar;

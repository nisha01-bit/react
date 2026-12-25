import React from "react";

function Header() {
  return (
    <header className="bg-[#E8DCCB] px-8 py-12 text-center">
      <p className="text-[#A67B5B] uppercase tracking-[4px] text-sm font-semibold mb-3">
        Manage Your Community
      </p>

      <h1 className="text-4xl md:text-5xl font-bold text-[#6B4423] mb-4">
        Your People, Your Space.
      </h1>

      <p className="text-[#8B735E] text-base md:text-lg max-w-xl mx-auto leading-relaxed">
        A simple and elegant way to create, manage and organize your user
        profiles.
      </p>

      <div className="mt-7">
        <a
          href="#create"
          className="inline-block bg-[#6B4423] text-white px-8 py-3 rounded-full hover:bg-[#8B5E3C] transition duration-300 shadow-md"
        >
          Create New User →
        </a>
      </div>
    </header>
  );
}

export default Header;

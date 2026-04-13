import React from "react";

const TopAppBar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#131313]/80 backdrop-blur-xl flex justify-between items-center px-6 h-20 border-b border-outline-variant/10">
      <div className="flex items-center gap-4">
        <span className="material-symbols-outlined text-primary cursor-pointer select-none">
          menu
        </span>
      </div>
      <h1 className="text-2xl font-headline italic tracking-tighter text-primary">
        SUNSET LOUNGE
      </h1>
      <div className="w-10 h-10 rounded-full overflow-hidden bg-surface-container-high border border-outline-variant/20">
        <img
          alt="User Profile"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6Ajsmi6ZgParPtjIJoeSfDkGJAV_EicgkFNhhlLXJPU1AxdRIusYWTav8u3b2haGfpQ83aUzFR_EKVtD-eL6fhHem_XlHVdk_fue33mQg8Y8e9qzfSF1RBh7GV71vOz1IwB9VR-ty263hK4w-BxVyWSaWFUw5xDVEoNmh5wOtIiPJERgfkRVl7Zjs0KJW5zvXgWu5P9Sb-QbYjWFYuLQL2hknF9z1iAWwPglTAZpzqZneV0XHL8YCGBMv7RHAxlX2uFoMPTgXI77P"
          className="w-full h-full object-cover"
        />
      </div>
    </nav>
  );
};

export default TopAppBar;

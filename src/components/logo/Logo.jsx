import React from "react";

const Logo = () => {
  return (
    <div className="flex items-center space-x-2 py-4">
        <img src="public/logo/logo.svg" alt="Logo" className="h-8 w-8"/>
        <span className="text-xl font-bold text-white">Car Rental</span>
    </div>
  );
}
export  default Logo;
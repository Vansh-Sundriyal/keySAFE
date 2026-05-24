import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-purple-950 text-white">
      <div className="mycontainer flex justify-around px-4 items-center h-14 py-6 ">
        <div className="logo font-bold">
            <span className="text-3xl text-yellow-300">&#123;</span>
            key<span className="text-2xl text-slate-400">SAFE</span>
            <span className="text-3xl text-yellow-300">&#125;</span>
        </div>
          <button className="cursor-pointer" onClick={() => window.open("https://github.com", "_blank")}>
          <img  className="invert w-16 hover:scale-110 transition-all" src="icons/github.png" alt="github" />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

